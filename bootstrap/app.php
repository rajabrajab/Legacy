<?php

use App\Http\Middleware\EnsureUserIsAdmin;
use App\Http\Middleware\HandleInertiaRequests;
use Illuminate\Database\Eloquent\ModelNotFoundException;
use Illuminate\Foundation\Application;
use Illuminate\Foundation\Configuration\Exceptions;
use Illuminate\Foundation\Configuration\Middleware;
use Illuminate\Http\Exceptions\HttpResponseException;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Middleware\AddLinkHeadersForPreloadedAssets;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use Inertia\ExceptionResponse;
use Inertia\Inertia;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\HttpKernel\Exception\NotFoundHttpException;

$isAdminDomain = fn (Request $request): bool => $request->getHost() === config('app.admin_domain');

return Application::configure(basePath: dirname(__DIR__))
    ->withRouting(
        web: __DIR__.'/../routes/web.php',
        commands: __DIR__.'/../routes/console.php',
        health: '/up',
    )
    ->withMiddleware(function (Middleware $middleware) use ($isAdminDomain): void {
        $middleware->web(append: [
            HandleInertiaRequests::class,
            AddLinkHeadersForPreloadedAssets::class,
        ]);

        $middleware->alias([
            'admin' => EnsureUserIsAdmin::class,
        ]);

        $middleware->redirectGuestsTo(fn (Request $request) => $isAdminDomain($request) ? route('admin.login') : route('login'));
        $middleware->redirectUsersTo(fn (Request $request) => $isAdminDomain($request) ? route('admin.dashboard') : route('home'));
    })
    ->withExceptions(function (Exceptions $exceptions): void {
        $wantsJson = fn (Request $request): bool => $request->is('api/*') || $request->expectsJson();

        $exceptions->shouldRenderJsonWhen($wantsJson);

        $exceptions->dontReportDuplicates();

        $exceptions->context(fn (): array => app()->runningInConsole() ? [] : array_filter([
            'url' => request()->url(),
            'method' => request()->method(),
            'route' => Route::currentRouteName(),
        ]));

        $exceptions->render(function (NotFoundHttpException $e, Request $request) use ($wantsJson): ?JsonResponse {
            if (config('app.debug') || ! $wantsJson($request) || ! $e->getPrevious() instanceof ModelNotFoundException) {
                return null;
            }

            return response()->json(['message' => 'Not found.'], 404);
        });

        Inertia::handleExceptionsUsing(function (ExceptionResponse $response) use ($wantsJson): ?Response {
            $status = $response->statusCode();

            if ($wantsJson($response->request)) {
                return null;
            }

            if ($status === 419) {
                Inertia::flash('error', 'The page expired, please try again.');

                return back(303);
            }

            if ($status < 400 || $status === 422 || $response->exception instanceof HttpResponseException) {
                return null;
            }

            if ($status >= 500 && config('app.debug')) {
                return null;
            }

            try {
                return $response
                    ->render('error', [
                        'status' => $status,
                        'message' => $status === 403 ? ($response->exception->getMessage() ?: null) : null,
                    ])
                    ->withSharedData()
                    ->toResponse($response->request);
            } catch (Throwable $e) {
                report($e);

                return null;
            }
        });
    })->create();
