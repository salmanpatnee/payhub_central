<?php

declare(strict_types=1);

namespace App\Actions\Brands;

use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Illuminate\Validation\ValidationException;

/**
 * Stores an uploaded logo on the private `local` disk under a random name and returns its path and SHA 256.
 * The caller saves the row, then deletes the old file with `delete()`. If the save fails, it deletes the new one.
 */
class StoreBrandLogo
{
    public function __construct(private readonly DetectLogoType $types) {}

    /**
     * @return array{logo_path: string, logo_hash: string}
     */
    public function handle(UploadedFile $file): array
    {
        return $this->handleBytes((string) file_get_contents($file->getRealPath()));
    }

    /**
     * @return array{logo_path: string, logo_hash: string}
     */
    public function handleBytes(string $bytes): array
    {
        $mime = $this->types->mime($bytes);

        if ($mime === null) {
            throw ValidationException::withMessages(['logo' => 'The logo must be a JPG, PNG, WEBP or SVG image.']);
        }

        $path = 'brands/'.Str::random(40).'.'.$this->types->extension($mime);
        Storage::disk('local')->put($path, $bytes);

        return ['logo_path' => $path, 'logo_hash' => hash('sha256', $bytes)];
    }

    public function delete(?string $path): void
    {
        if ($path !== null) {
            Storage::disk('local')->delete($path);
        }
    }
}
