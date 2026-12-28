<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Resources\OrderResource;
use App\Services\DashboardService;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function __invoke(DashboardService $dashboard): Response
    {
        return Inertia::render('admin/dashboard', [
            'stats' => $dashboard->stats(),
            'recentOrders' => OrderResource::collection($dashboard->recentOrders()),
        ]);
    }
}
