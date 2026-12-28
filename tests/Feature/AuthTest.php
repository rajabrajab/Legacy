<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class AuthTest extends TestCase
{
    use RefreshDatabase;

    private string $admin = 'http://admin.localhost';

    public function test_customer_can_register(): void
    {
        $this->post('/register', [
            'full_name' => 'Sara Ali',
            'email' => 'sara@example.com',
            'password' => 'password123',
            'password_confirmation' => 'password123',
        ])->assertRedirect(route('home'));

        $this->assertAuthenticated();
        $this->assertDatabaseHas('users', ['email' => 'sara@example.com', 'role' => 'customer']);
    }

    public function test_customer_can_log_in_and_out(): void
    {
        $user = User::factory()->create();

        $this->post('/login', ['email' => $user->email, 'password' => 'password'])
            ->assertRedirect(route('home'));
        $this->assertAuthenticatedAs($user);

        $this->post('/logout')->assertRedirect(route('home'));
        $this->assertGuest();
    }

    public function test_wrong_password_is_rejected(): void
    {
        $user = User::factory()->create();

        $this->post('/login', ['email' => $user->email, 'password' => 'wrong'])
            ->assertSessionHasErrors('email');
        $this->assertGuest();
    }

    public function test_inactive_user_cannot_log_in(): void
    {
        $user = User::factory()->inactive()->create();

        $this->post('/login', ['email' => $user->email, 'password' => 'password'])
            ->assertSessionHasErrors('email');
        $this->assertGuest();
    }

    public function test_admin_login_page_is_on_the_admin_subdomain(): void
    {
        $this->get("{$this->admin}/login")
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page->component('admin/login'));
    }

    public function test_guests_are_sent_to_the_admin_login(): void
    {
        $this->get("{$this->admin}/")->assertRedirect("{$this->admin}/login");
    }

    public function test_admin_can_log_in_and_see_the_dashboard(): void
    {
        $admin = User::factory()->admin()->create();

        $this->post("{$this->admin}/login", ['email' => $admin->email, 'password' => 'password'])
            ->assertRedirect("{$this->admin}");

        $this->get("{$this->admin}/")
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('admin/dashboard')
                ->where('stats.customers', 0));
    }

    public function test_customer_cannot_log_in_to_the_admin_panel(): void
    {
        $user = User::factory()->create();

        $this->post("{$this->admin}/login", ['email' => $user->email, 'password' => 'password'])
            ->assertSessionHasErrors('email');
        $this->assertGuest();
    }

    public function test_logged_in_customer_cannot_open_the_dashboard(): void
    {
        $this->actingAs(User::factory()->create())
            ->get("{$this->admin}/")
            ->assertForbidden();
    }
}
