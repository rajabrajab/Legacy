<?php

namespace App\Services;

use App\Models\Order;
use App\Models\Product;
use App\Models\User;

class DashboardService
{
    public function stats(): array
    {
        return [
            'customers' => User::where('role', 'customer')->count(),
            'products' => Product::count(),
            'orders' => Order::count(),
            'revenue' => number_format((float) Order::where('order_status', '!=', 'cancelled')->sum('total_amount'), 2, '.', ''),
        ];
    }

    public function recentOrders()
    {
        return Order::with('user:id,full_name')->latest('id')->take(5)->get();
    }
}
