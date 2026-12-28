<?php

namespace App\Services;

use App\Models\AdminLog;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Pagination\LengthAwarePaginator;
use Illuminate\Support\Facades\Auth;

class AdminLogService
{
    public function log(string $action, Model $target, ?string $details = null): void
    {
        AdminLog::create([
            'admin_id' => Auth::id(),
            'action_type' => $action,
            'target_table' => $target->getTable(),
            'target_id' => $target->getKey(),
            'details' => $details,
        ]);
    }

    public function paginate(): LengthAwarePaginator
    {
        return AdminLog::with('admin:id,full_name')->latest('id')->paginate(20);
    }
}
