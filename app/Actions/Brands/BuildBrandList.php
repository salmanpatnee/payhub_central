<?php

declare(strict_types=1);

namespace App\Actions\Brands;

use App\Models\Brand;

/**
 * One page of brands (active and archived) as plain arrays for the Brands list, sorted by name.
 * Selects only display columns, so the logo file path never leaves PHP.
 */
class BuildBrandList
{
    public const PER_PAGE = 15;

    /**
     * @return array{
     *     data: list<array{
     *         id: int,
     *         name: string,
     *         websiteUrl: string|null,
     *         primaryColor: string,
     *         secondaryColor: string|null,
     *         logoHref: string|null,
     *         archived: bool,
     *     }>,
     *     page: int,
     *     lastPage: int,
     *     total: int,
     * }
     */
    public function handle(?string $search): array
    {
        $term = trim((string) $search);

        $page = Brand::query()
            ->select(['id', 'name', 'slug', 'website_url', 'logo_hash', 'primary_color', 'secondary_color', 'logo_path', 'archived_at'])
            ->when($term !== '', fn ($query) => $query->where('name', 'like', '%'.addcslashes($term, '\\%_').'%'))
            ->orderBy('name')
            ->orderBy('id')
            ->paginate(self::PER_PAGE);

        return [
            'data' => array_values($page->getCollection()->map(fn (Brand $brand): array => [
                'id' => $brand->id,
                'name' => $brand->name,
                'websiteUrl' => $brand->website_url,
                'primaryColor' => $brand->primary_color,
                'secondaryColor' => $brand->secondary_color,
                'logoHref' => $brand->logo_path === null ? null : route('brands.logo', $brand->slug, false).'?v='.substr((string) $brand->logo_hash, 0, 12),
                'archived' => $brand->archived_at !== null,
            ])->all()),
            'page' => $page->currentPage(),
            'lastPage' => $page->lastPage(),
            'total' => $page->total(),
        ];
    }
}
