<?php

declare(strict_types=1);

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Symfony\Component\HttpFoundation\Response;

/**
 * Wraps the whole brands API call and writes one audit line per call. The line never holds the token.
 * The result comes from the status code (a 503 is `db_error`).
 */
class AuditBrandsCall
{
    private const RESULTS = [
        200 => 'ok',
        401 => 'unauthenticated',
        403 => 'https_required',
        429 => 'rate_limited',
        503 => 'db_error',
    ];

    public function handle(Request $request, Closure $next): Response
    {
        $started = hrtime(true);

        $response = $next($request);

        $slug = $request->attributes->get('deployment_slug');

        // The audit file must never break the call itself.
        try {
            Log::channel('brands_audit')->info('brands api call', [
                'endpoint' => 'brands',
                'result' => self::RESULTS[$response->getStatusCode()] ?? 'error',
                'deployment_slug' => is_string($slug) ? $slug : null,
                'ip' => $request->ip(),
                'duration_ms' => (int) round((hrtime(true) - $started) / 1_000_000),
                'status' => $response->getStatusCode(),
            ]);
        } catch (\Throwable) {
        }

        return $response;
    }
}
