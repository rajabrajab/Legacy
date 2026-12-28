<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class LoginErrorTest extends TestCase
{
    use RefreshDatabase;

    public function test_wrong_password_error_reaches_the_login_page(): void
    {
        $user = User::factory()->create();

        $this->from('/login')
            ->followingRedirects()
            ->post('/login', ['email' => $user->email, 'password' => 'wrong-password'])
            ->assertInertia(fn (Assert $page) => $page
                ->component('auth/login')
                ->where('errors.email', 'The email or password is incorrect.'));
    }

    public function test_wrong_password_error_reaches_the_admin_login_page(): void
    {
        $admin = User::factory()->admin()->create();

        $this->from('http://admin.localhost/login')
            ->followingRedirects()
            ->post('http://admin.localhost/login', ['email' => $admin->email, 'password' => 'wrong-password'])
            ->assertInertia(fn (Assert $page) => $page
                ->component('admin/login')
                ->where('errors.email', 'The email or password is incorrect.'));
    }
}
