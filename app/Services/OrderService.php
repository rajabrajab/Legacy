<?php

namespace App\Services;

use App\Models\Order;
use App\Models\ProductVariant;
use App\Models\User;
use Illuminate\Pagination\LengthAwarePaginator;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use Illuminate\Validation\ValidationException;

class OrderService
{
    public function __construct(private CartService $cart, private AdminLogService $logs) {}

    public function place(User $user, string $shippingAddress, string $paymentMethod): Order
    {
        return DB::transaction(function () use ($user, $shippingAddress, $paymentMethod) {
            $items = $this->cart->forUser($user)->items()->with('variant.product')->get();

            if ($items->isEmpty()) {
                throw ValidationException::withMessages(['cart' => 'Your cart is empty.']);
            }

            $total = 0;

            foreach ($items as $item) {
                $variant = ProductVariant::lockForUpdate()->find($item->variant_id);

                if ($item->quantity > $variant->stock_quantity) {
                    throw ValidationException::withMessages([
                        'cart' => "Not enough stock for {$item->variant->product->name} ({$variant->size} / {$variant->color}).",
                    ]);
                }

                $variant->decrement('stock_quantity', $item->quantity);
                $total += $item->quantity * $item->variant->product->base_price;
            }

            $order = $user->orders()->create([
                'total_amount' => $total,
                'shipping_address' => $shippingAddress,
                'order_status' => 'pending',
                'order_date' => now(),
            ]);

            foreach ($items as $item) {
                $order->items()->create([
                    'variant_id' => $item->variant_id,
                    'quantity' => $item->quantity,
                    'unit_price' => $item->variant->product->base_price,
                ]);
            }

            $isCard = $paymentMethod === 'card';

            $order->payment()->create([
                'payment_method' => $paymentMethod,
                'payment_status' => $isCard ? 'paid' : 'pending',
                'transaction_id' => $isCard ? 'TXN-'.Str::upper(Str::random(10)) : null,
                'payment_date' => $isCard ? now() : null,
            ]);

            $this->cart->forUser($user)->items()->delete();

            return $order;
        });
    }

    public function forUser(User $user): LengthAwarePaginator
    {
        return $user->orders()->with('payment')->latest('id')->paginate(10);
    }

    public function findForUser(User $user, int $id): Order
    {
        return $user->orders()->with(['items.variant.product.primaryImage', 'payment'])->findOrFail($id);
    }

    public function paginateForAdmin(?string $status): LengthAwarePaginator
    {
        return Order::with(['user:id,full_name,email', 'payment'])
            ->when($status, fn ($query) => $query->where('order_status', $status))
            ->latest('id')
            ->paginate(15)
            ->withQueryString();
    }

    public function load(Order $order): Order
    {
        return $order->load(['user', 'items.variant.product.primaryImage', 'payment']);
    }

    public function updateStatus(Order $order, string $status): void
    {
        DB::transaction(function () use ($order, $status) {
            if ($status === 'cancelled' && $order->order_status !== 'cancelled') {
                foreach ($order->items as $item) {
                    $item->variant->increment('stock_quantity', $item->quantity);
                }

                if ($order->payment?->payment_status === 'paid') {
                    $order->payment->update(['payment_status' => 'refunded']);
                }
            }

            if ($status === 'delivered' && $order->payment?->payment_status === 'pending') {
                $order->payment->update(['payment_status' => 'paid', 'payment_date' => now()]);
            }

            $old = $order->order_status;
            $order->update(['order_status' => $status]);

            $this->logs->log('update', $order, "Order status changed from {$old} to {$status}");
        });
    }
}
