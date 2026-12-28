<?php

namespace App\Http\Controllers;

use App\Http\Requests\AddToCartRequest;
use App\Http\Requests\UpdateCartItemRequest;
use App\Http\Resources\CartItemResource;
use App\Models\CartItem;
use App\Services\CartService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class CartController extends Controller
{
    public function __construct(private CartService $cart) {}

    public function index(Request $request): Response
    {
        $summary = $this->cart->items($request->user());

        return Inertia::render('cart', [
            'items' => CartItemResource::collection($summary['items']),
            'total' => $summary['total'],
        ]);
    }

    public function store(AddToCartRequest $request): RedirectResponse
    {
        $this->cart->add($request->user(), $request->validated('variant_id'), $request->validated('quantity'));

        Inertia::flash('success', 'Added to cart.');

        return back();
    }

    public function update(UpdateCartItemRequest $request, CartItem $item): RedirectResponse
    {
        $this->cart->update($request->user(), $item, $request->validated('quantity'));

        return back();
    }

    public function destroy(Request $request, CartItem $item): RedirectResponse
    {
        $this->cart->remove($request->user(), $item);

        return back();
    }
}
