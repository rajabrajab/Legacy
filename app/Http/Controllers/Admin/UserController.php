<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Resources\UserResource;
use App\Models\User;
use App\Services\UserService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class UserController extends Controller
{
    public function __construct(private UserService $users) {}

    public function index(Request $request): Response
    {
        return Inertia::render('admin/users/index', [
            'users' => UserResource::collection($this->users->paginate($request->query('search'))),
            'search' => $request->query('search', ''),
        ]);
    }

    public function update(User $user): RedirectResponse
    {
        $this->users->toggleActive($user);

        Inertia::flash('success', 'User updated.');

        return back();
    }
}
