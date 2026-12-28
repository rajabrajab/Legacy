<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Resources\AdminLogResource;
use App\Services\AdminLogService;
use Inertia\Inertia;
use Inertia\Response;

class AdminLogController extends Controller
{
    public function __invoke(AdminLogService $logs): Response
    {
        return Inertia::render('admin/logs/index', [
            'logs' => AdminLogResource::collection($logs->paginate()),
        ]);
    }
}
