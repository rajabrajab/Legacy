<?php

namespace App\Services;

use App\Models\User;
use Illuminate\Pagination\LengthAwarePaginator;
use Illuminate\Support\Facades\Auth;
use Illuminate\Validation\ValidationException;

class UserService
{
    public function __construct(private AdminLogService $logs) {}

    public function paginate(?string $search): LengthAwarePaginator
    {
        return User::withCount('orders')
            ->when($search, fn ($query) => $query->where(fn ($query) => $query
                ->where('full_name', 'like', "%{$search}%")
                ->orWhere('email', 'like', "%{$search}%")))
            ->latest('id')
            ->paginate(15)
            ->withQueryString();
    }

    public function toggleActive(User $user): void
    {
        if ($user->id === Auth::id()) {
            throw ValidationException::withMessages(['user' => 'You cannot deactivate your own account.']);
        }

        $user->update(['is_active' => ! $user->is_active]);

        $state = $user->is_active ? 'Activated' : 'Deactivated';
        $this->logs->log('update', $user, "{$state} user {$user->email}");
    }
}
