<?php

namespace App\Providers;

use Carbon\CarbonImmutable;
use Illuminate\Foundation\DevCommands;
use Illuminate\Http\Resources\Json\JsonResource;
use Illuminate\Support\Facades\Date;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Event;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\ServiceProvider;
use Illuminate\Validation\Rules\Password;
use Inertia\Ssr\SsrRenderFailed;

class AppServiceProvider extends ServiceProvider
{
    public function boot(): void
    {
        Date::use(CarbonImmutable::class);
        JsonResource::withoutWrapping();
        DevCommands::except('queue');

        DB::prohibitDestructiveCommands(app()->isProduction());

        Password::defaults(fn (): Password => app()->isProduction()
            ? Password::min(12)->mixedCase()->letters()->numbers()->symbols()->uncompromised()
            : Password::min(8),
        );

        Event::listen(function (SsrRenderFailed $event): void {
            Log::warning('Inertia SSR failed; the page was rendered client-side instead.', $event->toArray());
        });
    }
}
