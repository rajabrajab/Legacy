<?php

namespace App\Http\Controllers;

use App\Http\Requests\CheckoutRequest;
use App\Http\Resources\CartItemResource;
use App\Services\CartService;
use App\Services\OrderService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class CheckoutController extends Controller
{
    public function create(Request $request, CartService $cart): Response|RedirectResponse
    {
        $summary = $cart->items($request->user());

        if ($summary['items']->isEmpty()) {
            return redirect('/cart');
        }

        return Inertia::render('checkout', [
            'items' => CartItemResource::collection($summary['items']),
            'total' => $summary['total'],
            'address' => $request->user()->address ?? '',
        ]);
    }

    public function store(CheckoutRequest $request, OrderService $orders): RedirectResponse
    {
        $order = $orders->place($request->user(), $request->validated('shipping_address'), $request->validated('payment_method'));

        Inertia::flash('success', 'Thank you! Your order has been placed.');

        return redirect("/orders/{$order->id}");
    }
}
