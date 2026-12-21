<?php

use App\Http\Controllers\BrandsApiController;
use App\Http\Middleware\AuditBrandsCall;
use App\Http\Middleware\AuthenticateDeploymentToken;
use Illuminate\Support\Facades\Route;

// The `api/` prefix comes from bootstrap/app.php. Deployments call this with their own token.
Route::get('payhub/v1/brands', BrandsApiController::class)
    ->middleware([AuditBrandsCall::class, AuthenticateDeploymentToken::class])
    ->name('api.payhub.brands');
