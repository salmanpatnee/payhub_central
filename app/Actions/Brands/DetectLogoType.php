<?php

declare(strict_types=1);

namespace App\Actions\Brands;

/**
 * Finds a logo's type from its bytes, never from a file name. Only jpeg, png, webp and svg are allowed.
 */
class DetectLogoType
{
    private const EXTENSIONS = [
        'image/jpeg' => 'jpg',
        'image/png' => 'png',
        'image/webp' => 'webp',
        'image/svg+xml' => 'svg',
    ];

    /**
     * @return string|null the mime type, or null when it is not an allowed logo type
     */
    public function mime(string $bytes): ?string
    {
        $mime = (new \finfo(FILEINFO_MIME_TYPE))->buffer($bytes);

        if (is_string($mime) && isset(self::EXTENSIONS[$mime])) {
            return $mime;
        }

        // finfo often calls an SVG "text/xml" or "text/plain".
        if (is_string($mime) && str_starts_with($mime, 'text/') && preg_match('/<svg[\s>]/i', $bytes) === 1) {
            return 'image/svg+xml';
        }

        return null;
    }

    public function extension(string $mime): string
    {
        return self::EXTENSIONS[$mime] ?? 'bin';
    }
}
