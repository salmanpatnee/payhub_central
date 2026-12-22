<?php

declare(strict_types=1);

namespace App\Actions\Brands;

use App\Jobs\NotifyBrandsChangedJob;
use App\Models\Brand;
use Illuminate\Database\UniqueConstraintViolationException;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Str;

/**
 * Adds a brand. The slug comes from the name, is unique across active and archived brands, and never changes later.
 */
class CreateBrand
{
    private const ATTEMPTS = 3;

    public function __construct(private readonly StoreBrandLogo $logos) {}

    /**
     * @param  array{name: string, website_url?: string|null, primary_color: string, secondary_color?: string|null}  $data
     */
    public function handle(array $data, ?UploadedFile $logo = null): Brand
    {
        $stored = $logo === null ? [] : $this->logos->handle($logo);

        try {
            for ($attempt = 1; ; $attempt++) {
                try {
                    $brand = Brand::create([...$data, ...$stored, 'slug' => $this->freeSlug($data['name'])]);
                    NotifyBrandsChangedJob::send();

                    return $brand;
                } catch (UniqueConstraintViolationException $e) {
                    // Another save took the slug between our check and our insert: pick again.
                    if ($attempt >= self::ATTEMPTS) {
                        throw $e;
                    }
                }
            }
        } catch (\Throwable $e) {
            // A failed save leaves no orphan file.
            $this->logos->delete($stored['logo_path'] ?? null);

            throw $e;
        }
    }

    private function freeSlug(string $name): string
    {
        $base = Str::limit(Str::slug($name), 240, '');
        $base = $base === '' ? 'brand' : $base;

        $slug = $base;

        for ($n = 1; Brand::where('slug', $slug)->exists(); $n++) {
            $slug = $base.'-'.$n;
        }

        return $slug;
    }
}
