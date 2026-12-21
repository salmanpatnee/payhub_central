<?php

declare(strict_types=1);

namespace App\Actions\Brands;

use App\Models\Brand;

/**
 * The full brand snapshot for deployments (contract v1): every brand, archived ones included, sorted by name.
 */
class BuildBrandsReply
{
    /**
     * @return array{contract_version: string, generated_at: string, brands: list<array<string, mixed>>}
     */
    public function handle(): array
    {
        $brands = Brand::query()->orderBy('name')->orderBy('id')->get();

        return [
            'contract_version' => 'v1',
            'generated_at' => now()->toIso8601String(),
            'brands' => array_values($brands->map(fn (Brand $brand): array => [
                'slug' => $brand->slug,
                'name' => $brand->name,
                'website_url' => $brand->website_url,
                'primary_color' => $brand->primary_color,
                'secondary_color' => $brand->secondary_color,
                'logo_url' => $brand->logo_path === null ? null : route('brands.logo', $brand->slug),
                'logo_hash' => $brand->logo_path === null ? null : $brand->logo_hash,
                'archived' => $brand->archived_at !== null,
                'updated_at' => $brand->updated_at?->toIso8601String(),
            ])->all()),
        ];
    }
}
