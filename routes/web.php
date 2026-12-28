<?php

use App\Http\Controllers\Admin;
use App\Http\Controllers\Auth\LoginController;
use App\Http\Controllers\Auth\RegisterController;
use App\Http\Controllers\CartController;
use App\Http\Controllers\CheckoutController;
use App\Http\Controllers\HomeController;
use App\Http\Controllers\OrderController;
use App\Http\Controllers\ProductController;
use Illuminate\Support\Facades\Route;

Route::domain(config('app.admin_domain'))->name('admin.')->group(function () {
    Route::middleware('guest')->group(function () {
        Route::get('/login', [Admin\LoginController::class, 'create'])->name('login');
        Route::post('/login', [Admin\LoginController::class, 'store'])->middleware('throttle:5,1');
    });

    Route::middleware(['auth', 'admin'])->group(function () {
        Route::get('/', Admin\DashboardController::class)->name('dashboard');
        Route::post('/logout', [Admin\LoginController::class, 'destroy'])->name('logout');

        Route::resource('categories', Admin\CategoryController::class)->except('show');
        Route::resource('products', Admin\ProductController::class)->except('show');

        Route::post('/products/{product}/images', [Admin\ProductImageController::class, 'store']);
        Route::put('/images/{image}', [Admin\ProductImageController::class, 'update']);
        Route::delete('/images/{image}', [Admin\ProductImageController::class, 'destroy']);

        Route::post('/products/{product}/variants', [Admin\ProductVariantController::class, 'store']);
        Route::put('/variants/{variant}', [Admin\ProductVariantController::class, 'update']);
        Route::delete('/variants/{variant}', [Admin\ProductVariantController::class, 'destroy']);

        Route::resource('orders', Admin\OrderController::class)->only(['index', 'show', 'update']);
        Route::resource('users', Admin\UserController::class)->only(['index', 'update']);
        Route::get('/logs', Admin\AdminLogController::class)->name('logs');
    });
});

Route::domain(config('app.domain'))->group(function () {
    Route::get('/', HomeController::class)->name('home');
    Route::get('/products', [ProductController::class, 'index'])->name('products.index');
    Route::get('/products/{id}', [ProductController::class, 'show'])->whereNumber('id')->name('products.show');

    Route::middleware('guest')->group(function () {
        Route::get('/login', [LoginController::class, 'create'])->name('login');
        Route::post('/login', [LoginController::class, 'store'])->middleware('throttle:5,1');
        Route::get('/register', [RegisterController::class, 'create'])->name('register');
        Route::post('/register', [RegisterController::class, 'store']);
    });

    Route::middleware('auth')->group(function () {
        Route::post('/logout', [LoginController::class, 'destroy'])->name('logout');

        Route::get('/cart', [CartController::class, 'index'])->name('cart');
        Route::post('/cart', [CartController::class, 'store']);
        Route::put('/cart/{item}', [CartController::class, 'update']);
        Route::delete('/cart/{item}', [CartController::class, 'destroy']);

        Route::get('/checkout', [CheckoutController::class, 'create'])->name('checkout');
        Route::post('/checkout', [CheckoutController::class, 'store']);

        Route::get('/orders', [OrderController::class, 'index'])->name('orders.index');
        Route::get('/orders/{id}', [OrderController::class, 'show'])->whereNumber('id')->name('orders.show');
    });
});
