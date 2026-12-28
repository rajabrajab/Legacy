<?php

namespace App\Services;

use App\Models\Cart;
use App\Models\CartItem;
use App\Models\ProductVariant;
use App\Models\User;
use Illuminate\Validation\ValidationException;

class CartService
{
    public function forUser(User $user): Cart
    {
        return Cart::firstOrCreate(['user_id' => $user->id]);
    }

    public function items(User $user): array
    {
        $items = $this->forUser($user)
            ->items()
            ->with('variant.product.primaryImage')
            ->get();

        $total = $items->sum(fn (CartItem $item) => $item->quantity * $item->variant->product->base_price);

        return [
            'items' => $items,
            'total' => number_format($total, 2, '.', ''),
        ];
    }

    public function count(User $user): int
    {
        return (int) $user->cart?->items()->sum('quantity');
    }

    public function add(User $user, int $variantId, int $quantity): void
    {
        $variant = ProductVariant::findOrFail($variantId);
        $cart = $this->forUser($user);
        $item = $cart->items()->firstOrNew(['variant_id' => $variant->id]);

        $newQuantity = ($item->quantity ?? 0) + $quantity;
        $this->ensureInStock($variant, $newQuantity);

        $item->quantity = $newQuantity;
        $item->save();
        $cart->touch();
    }

    public function update(User $user, CartItem $item, int $quantity): void
    {
        $this->ensureOwner($user, $item);
        $this->ensureInStock($item->variant, $quantity);

        $item->update(['quantity' => $quantity]);
        $item->cart->touch();
    }

    public function remove(User $user, CartItem $item): void
    {
        $this->ensureOwner($user, $item);

        $item->delete();
    }

    private function ensureOwner(User $user, CartItem $item): void
    {
        abort_unless($item->cart->user_id === $user->id, 404);
    }

    private function ensureInStock(ProductVariant $variant, int $quantity): void
    {
        if ($quantity > $variant->stock_quantity) {
            throw ValidationException::withMessages([
                'quantity' => "Only {$variant->stock_quantity} left in stock.",
            ]);
        }
    }
}
