<?php

declare(strict_types=1);

namespace App\Actions\Brands;

use GuzzleHttp\Exception\ConnectTimeoutException;
use GuzzleHttp\Exception\NetworkTimeoutException;
use GuzzleHttp\Exception\ResponseTimeoutException;
use Illuminate\Http\Client\ConnectionException;
use Illuminate\Support\Facades\Http;
use SensitiveParameter;

/**
 * The one call to a PayHub's temporary brands endpoint (10 seconds, no redirects, no retry).
 * Every failure becomes a fixed line in an ImportRefused. The reply body is never printed.
 */
class FetchPayHubBrands
{
    private const PATH = '/api/central/v1/brands';

    /**
     * @return list<mixed> the raw `brands` rows
     */
    public function handle(string $baseUrl, #[SensitiveParameter] string $token): array
    {
        try {
            $response = Http::withToken($token)
                ->acceptJson()
                ->timeout(10)
                ->connectTimeout(10)
                ->withoutRedirecting()
                ->get($baseUrl.self::PATH);
        } catch (ConnectionException $e) {
            throw new ImportRefused($this->isTimeout($e) ? 'PayHub did not answer in time.' : 'PayHub could not be reached.');
        }

        $status = $response->status();

        if ($status !== 200) {
            throw new ImportRefused(match (true) {
                $status >= 300 && $status < 400 => 'PayHub redirected the call (HTTP '.$status.').',
                $status === 401 => 'PayHub refused the token (HTTP 401).',
                $status === 403 => 'PayHub needs HTTPS (HTTP 403).',
                $status === 404 => 'PayHub has no brands import endpoint (HTTP 404).',
                $status === 429 => 'PayHub says too many calls (HTTP 429). Try again in a minute.',
                default => 'PayHub answered HTTP '.$status.'.',
            });
        }

        $json = json_decode($response->body(), true);

        if (! is_array($json) || ($json['contract_version'] ?? null) !== 'v1'
            || ! isset($json['brands']) || ! is_array($json['brands']) || ! array_is_list($json['brands'])) {
            throw new ImportRefused('PayHub sent a reply that is not the expected v1 brand list.');
        }

        return $json['brands'];
    }

    private function isTimeout(ConnectionException $e): bool
    {
        $previous = $e->getPrevious();

        if ($previous instanceof ConnectTimeoutException
            || $previous instanceof NetworkTimeoutException
            || $previous instanceof ResponseTimeoutException) {
            return true;
        }

        return str_contains($e->getMessage(), 'cURL error 28');
    }
}
