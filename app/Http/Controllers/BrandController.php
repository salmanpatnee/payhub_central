<?php

declare(strict_types=1);

namespace App\Http\Controllers;

use App\Actions\Brands\BuildBrandList;
use App\Actions\Brands\CreateBrand;
use App\Actions\Brands\SetBrandArchived;
use App\Actions\Brands\UpdateBrand;
use App\Http\Requests\StoreBrandRequest;
use App\Http\Requests\UpdateBrandRequest;
use App\Models\Brand;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Arr;
use Inertia\Inertia;
use Inertia\Response;

class BrandController extends Controller
{
    /**
     * Show every brand, active and archived. Plain arrays, never models.
     */
    public function index(Request $request, BuildBrandList $list): Response
    {
        $search = $request->query('search');
        $search = is_string($search) ? $search : '';

        return Inertia::render('brands/Index', [
            'brands' => $list->handle($search),
            'search' => $search,
        ]);
    }

    /**
     * Show the add form.
     */
    public function create(): Response
    {
        return Inertia::render('brands/Create');
    }

    /**
     * Add a brand.
     */
    public function store(StoreBrandRequest $request, CreateBrand $create): RedirectResponse
    {
        /** @var array{name: string, website_url: string|null, primary_color: string, secondary_color: string|null} $data */
        $data = Arr::except($request->validated(), ['logo']);

        $create->handle($data, $request->file('logo'));

        Inertia::flash('toast', ['type' => 'success', 'message' => __('Brand added.')]);

        return to_route('brands.index');
    }

    /**
     * Show the edit form. An explicit array, never the model.
     */
    public function edit(Brand $brand): Response
    {
        return Inertia::render('brands/Edit', [
            'brand' => [
                'id' => $brand->id,
                'name' => $brand->name,
                'websiteUrl' => $brand->website_url,
                'primaryColor' => $brand->primary_color,
                'secondaryColor' => $brand->secondary_color,
                'logoHref' => $brand->logo_path === null
                    ? null
                    : route('brands.logo', $brand->slug, false).'?v='.substr((string) $brand->logo_hash, 0, 12),
            ],
        ]);
    }

    /**
     * Change a brand. The slug stays as it is.
     */
    public function update(UpdateBrandRequest $request, Brand $brand, UpdateBrand $update): RedirectResponse
    {
        /** @var array{name: string, website_url: string|null, primary_color: string, secondary_color: string|null} $data */
        $data = Arr::except($request->validated(), ['logo']);

        $update->handle($brand, $data, $request->file('logo'));

        Inertia::flash('toast', ['type' => 'success', 'message' => __('Brand saved.')]);

        return to_route('brands.index');
    }

    /**
     * Archive or restore. The wanted state is sent, not flipped.
     */
    public function archived(Request $request, Brand $brand, SetBrandArchived $set): RedirectResponse
    {
        $request->validate(['archived' => ['required', 'boolean']]);
        $archived = $request->boolean('archived');

        $set->handle($brand, $archived);

        Inertia::flash('toast', [
            'type' => 'success',
            'message' => $archived ? __('Brand made inactive.') : __('Brand made active.'),
        ]);

        return to_route('brands.index');
    }
}
