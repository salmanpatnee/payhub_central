<?php

declare(strict_types=1);

namespace App\Actions\Customers;

use Illuminate\Http\Client\ConnectionException;
use Illuminate\Support\Facades\Http;
use JsonException;
use SensitiveParameter;

/**
 * The one HTTP call to PayHub's customer endpoints (list and history). Never retries, never follows a
 * redirect, never keeps exception text. The query can hold an email, so it is never logged.
 */
class FetchCustomers
{
    private const MAX_BODY_BYTES = 1048576;

    /**
     * @param  array<string, scalar>  $query
     */
    public function handle(string $baseUrl, #[SensitiveParameter] string $token, string $path, array $query): CustomerReply
    {
        try {
            $response = Http::withToken($token)
                ->acceptJson()
                ->timeout(10)
                ->connectTimeout(10)
                ->withoutRedirecting()
                ->get(rtrim($baseUrl, '/').$path, $query);
        } catch (ConnectionException) {
            return new CustomerReply(null, null, null);
        }

        $retryAfter = $response->header('Retry-After');

        return new CustomerReply(
            $response->status(),
            $this->decode($response->body()),
            $retryAfter === '' ? null : $retryAfter,
        );
    }

    /**
     * @return array<mixed>|null
     */
    private function decode(string $body): ?array
    {
        if ($body === '' || strlen($body) > self::MAX_BODY_BYTES) {
            return null;
        }

        try {
            $decoded = json_decode($body, true, 512, JSON_THROW_ON_ERROR);
        } catch (JsonException) {
            return null;
        }

        return is_array($decoded) ? $decoded : null;
    }
}
