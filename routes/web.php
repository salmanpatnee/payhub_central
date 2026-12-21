<?php

use App\Http\Controllers\BrandController;
use App\Http\Controllers\BrandLogoController;
use App\Http\Controllers\CustomerController;
use App\Http\Controllers\DeploymentController;
use App\Http\Controllers\HomeController;
use App\Http\Controllers\StaffController;
use App\Http\Middleware\HandleInertiaRequests;
use Illuminate\Cookie\Middleware\AddQueuedCookiesToResponse;
use Illuminate\Cookie\Middleware\EncryptCookies;
use Illuminate\Foundation\Http\Middleware\PreventRequestForgery;
use Illuminate\Session\Middleware\StartSession;
use Illuminate\Support\Facades\Route;
use Illuminate\View\Middleware\ShareErrorsFromSession;

Route::redirect('/', '/dashboard')->name('home');

// Public on purpose: client payment pages load logos from here. No session or cookies, so the reply can be cached.
Route::get('brands/{slug}/logo', BrandLogoController::class)
    ->where('slug', '[a-z0-9-]+')
    ->middleware('throttle:60,1')
    ->withoutMiddleware([
        EncryptCookies::class,
        PreventRequestForgery::class,
        AddQueuedCookiesToResponse::class,
        StartSession::class,
        ShareErrorsFromSession::class,
        HandleInertiaRequests::class,
    ])
    ->name('brands.logo');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('dashboard', HomeController::class)->name('dashboard');
    Route::resource('deployments', DeploymentController::class)
        ->only(['index', 'create', 'store', 'show', 'edit', 'update', 'destroy'])
        ->where(['deployment' => '[a-z0-9-]+']);
    Route::patch('deployments/{deployment}/active', [DeploymentController::class, 'active'])
        ->where('deployment', '[a-z0-9-]+')->name('deployments.active');
    Route::get('brands', [BrandController::class, 'index'])->name('brands.index');
    Route::get('brands/create', [BrandController::class, 'create'])->name('brands.create');
    Route::post('brands', [BrandController::class, 'store'])->name('brands.store');
    Route::get('brands/{brand}/edit', [BrandController::class, 'edit'])->whereNumber('brand')->name('brands.edit');
    Route::put('brands/{brand}', [BrandController::class, 'update'])->whereNumber('brand')->name('brands.update');
    Route::patch('brands/{brand}/archived', [BrandController::class, 'archived'])->whereNumber('brand')->name('brands.archived');
    Route::get('deployments/{deployment}/customers', [CustomerController::class, 'index'])
        ->where('deployment', '[a-z0-9-]+')->name('deployments.customers.index');
    Route::post('deployments/{deployment}/customers/history', [CustomerController::class, 'history'])
        ->where('deployment', '[a-z0-9-]+')->name('deployments.customers.history');
});

// `auth.session` logs out a session whose password hash is old, even if a request in flight wrote it back.
Route::middleware(['auth', 'verified', 'auth.session'])->group(function () {
    Route::resource('staff', StaffController::class)
        ->only(['index', 'create', 'store', 'edit', 'update', 'destroy'])
        ->parameters(['staff' => 'user'])
        ->where(['user' => '[0-9]+']);
    Route::put('staff/{user}/password', [StaffController::class, 'password'])
        ->where('user', '[0-9]+')->name('staff.password');
});

require __DIR__.'/settings.php';
