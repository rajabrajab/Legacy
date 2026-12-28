<?php

namespace App\Http\Controllers;

use App\Http\Resources\OrderResource;
use App\Services\OrderService;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class OrderController extends Controller
{
    public function __construct(private OrderService $orders) {}

    public function index(Request $request): Response
    {
        return Inertia::render('orders/index', [
            'orders' => OrderResource::collection($this->orders->forUser($request->user())),
        ]);
    }

    public function show(Request $request, int $id): Response
    {
        return Inertia::render('orders/show', [
            'order' => new OrderResource($this->orders->findForUser($request->user(), $id)),
        ]);
    }
}
