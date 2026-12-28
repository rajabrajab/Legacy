<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\Request;
use Illuminate\Session\TokenMismatchException;
use Illuminate\Support\Facades\Exceptions;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use Inertia\Ssr\SsrErrorType;
use Inertia\Ssr\SsrRenderFailed;
use Inertia\Testing\AssertableInertia as Assert;
use RuntimeException;
use Tests\TestCase;

class ErrorHandlingTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();

        Route::middleware('web')->prefix('_test')->group(function () {
            Route::get('forbidden', fn () => abort(403, 'You cannot view this order.'));
            Route::get('server-error', fn () => throw new RuntimeException('Secret internal detail'));
            Route::post('expired', fn () => throw new TokenMismatchException);
            Route::post('validate', fn (Request $request) => $request->validate(['email' => 'required']));
            Route::get('users/{user}', fn (User $user) => $user);
        });
    }

    public function test_unknown_pages_render_the_not_found_page(): void
    {
        $this->get('/this-page-does-not-exist')
            ->assertNotFound()
            ->assertSee('"component":"error"', false)
            ->assertInertia(fn (Assert $page) => $page
                ->component('error')
                ->where('status', 404)
                ->where('message', null)
                ->has('name'));
    }

    public function test_forbidden_pages_show_the_message_written_for_the_user(): void
    {
        $this->get('/_test/forbidden')
            ->assertForbidden()
            ->assertInertia(fn (Assert $page) => $page
                ->component('error')
                ->where('status', 403)
                ->where('message', 'You cannot view this order.'));
    }

    public function test_server_errors_render_the_error_page_without_details_when_debug_is_off(): void
    {
        Exceptions::fake();
        config(['app.debug' => false]);

        $this->get('/_test/server-error')
            ->assertInternalServerError()
            ->assertInertia(fn (Assert $page) => $page
                ->component('error')
                ->where('status', 500)
                ->where('message', null))
            ->assertDontSee('Secret internal detail');

        Exceptions::assertReported(RuntimeException::class);
    }

    public function test_server_errors_keep_the_detailed_exception_page_when_debug_is_on(): void
    {
        Exceptions::fake();
        config(['app.debug' => true]);

        $this->get('/_test/server-error')
            ->assertInternalServerError()
            ->assertSee('Secret internal detail')
            ->assertDontSee('"component":"error"', false);
    }

    public function test_the_plain_error_page_is_used_if_the_error_page_itself_fails(): void
    {
        Exceptions::fake();
        Inertia::share('broken', fn () => throw new RuntimeException('Shared prop failed'));

        $this->get('/this-page-does-not-exist')
            ->assertNotFound()
            ->assertDontSee('"component":"error"', false);

        Exceptions::assertReported(fn (RuntimeException $e) => $e->getMessage() === 'Shared prop failed');
    }

    public function test_expired_pages_redirect_back_with_a_flash_message(): void
    {
        $this->from('/cart')
            ->post('/_test/expired')
            ->assertStatus(303)
            ->assertRedirect('/cart')
            ->assertSessionHas('inertia.flash_data.error', 'The page expired, please try again.');
    }

    public function test_validation_errors_still_redirect_back(): void
    {
        $this->from('/checkout')
            ->post('/_test/validate')
            ->assertRedirect('/checkout')
            ->assertSessionHasErrors('email');
    }

    public function test_json_requests_receive_json_errors(): void
    {
        $this->getJson('/this-page-does-not-exist')
            ->assertNotFound()
            ->assertJsonStructure(['message']);
    }

    public function test_json_not_found_errors_hide_model_names_when_debug_is_off(): void
    {
        config(['app.debug' => false]);

        $this->getJson('/_test/users/999')
            ->assertNotFound()
            ->assertExactJson(['message' => 'Not found.']);
    }

    public function test_ssr_failures_are_logged(): void
    {
        Log::spy();

        SsrRenderFailed::dispatch(
            ['component' => 'welcome', 'url' => '/'],
            'window is not defined',
            SsrErrorType::BrowserApi,
        );

        Log::shouldHaveReceived('warning')
            ->once()
            ->withArgs(fn (string $message, array $context) => $context['component'] === 'welcome'
                && $context['error'] === 'window is not defined');
    }
}
