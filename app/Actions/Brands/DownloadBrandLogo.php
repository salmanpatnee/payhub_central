<?php

declare(strict_types=1);

namespace App\Actions\Brands;

use Illuminate\Http\Client\ConnectionException;
use Illuminate\Support\Facades\Http;

/**
 * Downloads one logo for the import. Only HTTPS, and only from the deployment's own host and port.
 * No redirects, 10 seconds, 2 MB cap enforced while reading, and the type is checked from the bytes.
 * Returns the bytes, or null for any problem (the caller prints a warning and imports the brand without a logo).
 */
class DownloadBrandLogo
{
    private const MAX_BYTES = 2 * 1024 * 1024;

    public function __construct(private readonly DetectLogoType $types) {}

    public function handle(string $logoUrl, string $baseUrl): ?string
    {
        if (! str_starts_with(strtolower($logoUrl), 'https://') || $this->origin($logoUrl) === null
            || $this->origin($logoUrl) !== $this->origin($baseUrl)) {
            return null;
        }

        try {
            $response = Http::timeout(10)
                ->connectTimeout(10)
                ->withoutRedirecting()
                ->withOptions(['stream' => true])
                ->get($logoUrl);

            if ($response->status() !== 200) {
                return null;
            }

            $body = $response->toPsrResponse()->getBody();
            $bytes = '';

            while (! $body->eof()) {
                $bytes .= $body->read(8192);

                if (strlen($bytes) > self::MAX_BYTES) {
                    return null;
                }
            }
        } catch (ConnectionException) {
            return null;
        }

        return $bytes !== '' && $this->types->mime($bytes) !== null ? $bytes : null;
    }

    /**
     * "host:port" in lowercase, the port defaulting to 443. Null when the URL has no host.
     */
    private function origin(string $url): ?string
    {
        $parts = parse_url($url);

        if (! is_array($parts) || ! isset($parts['host']) || $parts['host'] === '') {
            return null;
        }

        return strtolower($parts['host']).':'.($parts['port'] ?? 443);
    }
}
