<?php

declare(strict_types=1);

namespace App\Http\Middleware;

use App\Models\Deployment;
use Closure;
use Illuminate\Contracts\Encryption\DecryptException;
use Illuminate\Database\QueryException;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Crypt;
use Illuminate\Support\Facades\RateLimiter;
use Symfony\Component\HttpFoundation\Response;

/**
 * Guards the brands API, in this order: HTTPS, 30 calls a minute per IP (counted first, so 401s count too),
 * the token match, then 6 calls a minute per token.
 *
 * The token matches a deployment that is not removed (paused ones count). It is compared with every candidate
 * in constant time with no early exit. It is never logged or returned, and limit keys hold only its hash.
 */
class AuthenticateDeploymentToken
{
    private const IP_LIMIT = 30;

    private const TOKEN_LIMIT = 6;

    private const WINDOW_SECONDS = 60;

    public function handle(Request $request, Closure $next): Response
    {
        if (! $request->secure()) {
            return response()->json(['error' => 'https_required'], 403);
        }

        $ipKey = 'brands-ip|'.$request->ip();

        if (RateLimiter::tooManyAttempts($ipKey, self::IP_LIMIT)) {
            return $this->tooMany($ipKey);
        }

        RateLimiter::hit($ipKey, self::WINDOW_SECONDS);

        $bearer = (string) $request->bearerToken();

        try {
            $matched = $this->match($bearer);
        } catch (QueryException) {
            // A fixed body: never the database message.
            return response()->json(['error' => 'brands_unavailable'], 503);
        }

        if ($matched === null) {
            return response()->json(['error' => 'unauthenticated'], 401);
        }

        $tokenKey = 'brands-token|'.hash('sha256', 'brands-limit|'.$bearer);

        if (RateLimiter::tooManyAttempts($tokenKey, self::TOKEN_LIMIT)) {
            return $this->tooMany($tokenKey);
        }

        RateLimiter::hit($tokenKey, self::WINDOW_SECONDS);

        $request->attributes->set('deployment_slug', $matched->slug);

        return $next($request);
    }

    private function match(string $bearer): ?Deployment
    {
        $matched = null;

        // Removed deployments are left out by soft delete and have a null token anyway.
        foreach (Deployment::query()->select(['id', 'slug', 'token'])->whereNotNull('token')->get() as $deployment) {
            $token = $this->decrypt($deployment->getRawOriginal('token'));

            // No early exit: every candidate is compared.
            if ($token !== null && $bearer !== '' && hash_equals($token, $bearer) && $matched === null) {
                $matched = $deployment;
            }
        }

        return $matched;
    }

    private function tooMany(string $key): JsonResponse
    {
        return response()
            ->json(['error' => 'rate_limited'], 429)
            ->header('Retry-After', (string) max(1, RateLimiter::availableIn($key)));
    }

    private function decrypt(mixed $stored): ?string
    {
        try {
            return is_string($stored) ? Crypt::decryptString($stored) : null;
        } catch (DecryptException) {
            // A row that cannot be read (for example after an APP_KEY change) is just no match.
            return null;
        }
    }
}
