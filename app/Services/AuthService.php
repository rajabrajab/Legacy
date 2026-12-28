<?php

namespace App\Services;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class AuthService
{
    public function login(Request $request, array $credentials, bool $adminOnly = false): bool
    {
        $credentials['is_active'] = true;

        if ($adminOnly) {
            $credentials['role'] = 'admin';
        }

        if (! Auth::attempt($credentials)) {
            return false;
        }

        $request->session()->regenerate();

        return true;
    }

    public function register(Request $request, array $data): User
    {
        $user = User::create($data);

        Auth::login($user);
        $request->session()->regenerate();

        return $user;
    }

    public function logout(Request $request): void
    {
        Auth::logout();

        $request->session()->invalidate();
        $request->session()->regenerateToken();
    }
}
