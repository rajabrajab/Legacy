<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\OrderStatusRequest;
use App\Http\Resources\OrderResource;
use App\Models\Order;
use App\Services\OrderService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class OrderController extends Controller
{
    public function __construct(private OrderService $orders) {}

    public function index(Request $request): Response
    {
        return Inertia::render('admin/orders/index', [
            'orders' => OrderResource::collection($this->orders->paginateForAdmin($request->query('status'))),
            'status' => $request->query('status', ''),
            'statuses' => Order::STATUSES,
        ]);
    }

    public function show(Order $order): Response
    {
        return Inertia::render('admin/orders/show', [
            'order' => new OrderResource($this->orders->load($order)),
            'statuses' => Order::STATUSES,
        ]);
    }

    public function update(OrderStatusRequest $request, Order $order): RedirectResponse
    {
        $this->orders->updateStatus($order, $request->validated('order_status'));

        Inertia::flash('success', 'Order status updated.');

        return back();
    }
}
