<?php

declare(strict_types=1);

namespace App\Actions\Brands;

use App\Models\Brand;
use App\Models\Deployment;
use Illuminate\Contracts\Encryption\DecryptException;
use Illuminate\Database\QueryException;
use Illuminate\Support\Facades\Crypt;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Validator;

/**
 * One time copy of a deployment's brands into Central. Slugs are kept as they are, and a brand that already
 * exists in Central is never overwritten (a skipped one whose name, website or colors differ is listed as a clash).
 * Every row is checked before anything is saved, and the brands are saved in one transaction.
 */
class ImportBrands
{
    public function __construct(
        private readonly FetchPayHubBrands $fetch,
        private readonly DownloadBrandLogo $download,
        private readonly StoreBrandLogo $logos,
    ) {}

    /**
     * @return array{imported: int, skipped: int, clashes: list<string>, warnings: list<string>}
     */
    public function handle(Deployment $deployment): array
    {
        if (! str_starts_with(strtolower($deployment->base_url), 'https://')) {
            throw new ImportRefused('The deployment address is not HTTPS.');
        }

        $rows = $this->validRows($this->fetch->handle($deployment->base_url, $this->token($deployment)));

        $existing = Brand::query()->whereIn('slug', array_keys($rows))->get()->keyBy('slug');

        $skipped = 0;
        $clashes = [];
        $warnings = [];
        $stored = [];
        $new = [];

        try {
            foreach ($rows as $slug => $row) {
                $current = $existing->get($slug);

                if ($current !== null) {
                    $skipped++;

                    if ($this->differs($current, $row)) {
                        $clashes[] = $slug;
                    }

                    continue;
                }

                $logo = [];

                if ($row['logo_url'] !== null) {
                    $bytes = $this->download->handle($row['logo_url'], $deployment->base_url);

                    if ($bytes === null) {
                        $warnings[] = $slug.': the logo could not be downloaded, so it was imported without one.';
                    } else {
                        $logo = $stored[$slug] = $this->logos->handleBytes($bytes);
                    }
                }

                $new[] = [
                    'slug' => $slug,
                    'name' => $row['name'],
                    'website_url' => $row['website_url'],
                    'primary_color' => $row['primary_color'],
                    'secondary_color' => $row['secondary_color'],
                    ...$logo,
                ];
            }

            DB::transaction(function () use ($new): void {
                foreach ($new as $attributes) {
                    Brand::create($attributes);
                }
            });
        } catch (QueryException) {
            foreach ($stored as $logo) {
                $this->logos->delete($logo['logo_path']);
            }

            throw new ImportRefused('The brands could not be saved, so nothing was imported.');
        }

        return ['imported' => count($new), 'skipped' => $skipped, 'clashes' => $clashes, 'warnings' => $warnings];
    }

    /**
     * Reads the token from the raw column, like the pull does, so a bad key gives no match instead of an error.
     */
    private function token(Deployment $deployment): string
    {
        try {
            $stored = $deployment->getRawOriginal('token');
            $token = is_string($stored) ? Crypt::decryptString($stored) : null;
        } catch (DecryptException) {
            $token = null;
        }

        return $token ?? throw new ImportRefused('The deployment has no readable token.');
    }

    /**
     * Checks every row before anything is saved. Any bad row stops the whole import.
     *
     * @param  list<mixed>  $rows
     * @return array<string, array{name: string, website_url: string|null, primary_color: string, secondary_color: string|null, logo_url: string|null}>
     */
    private function validRows(array $rows): array
    {
        $clean = [];

        foreach ($rows as $position => $row) {
            $number = $position + 1;

            if (! is_array($row)) {
                throw new ImportRefused("Row {$number} is not a brand. Nothing was imported.");
            }

            $row = $this->normalise($row);

            $validator = Validator::make($row, [
                'slug' => ['required', 'string', 'max:255', 'regex:/^[a-z0-9-]+$/'],
                'name' => ['required', 'string', 'max:255'],
                'website_url' => ['nullable', 'string', 'max:255', 'url:http,https'],
                'primary_color' => ['required', 'string', 'regex:/^#[0-9A-F]{6}$/'],
                'secondary_color' => ['nullable', 'string', 'regex:/^#[0-9A-F]{6}$/'],
                'logo_url' => ['nullable', 'string'],
            ]);

            if ($validator->fails()) {
                // Field names only, never the values.
                $fields = implode(', ', array_keys($validator->errors()->toArray()));

                throw new ImportRefused("Row {$number} has a bad value in: {$fields}. Fix it in PayHub first. Nothing was imported.");
            }

            if (isset($clean[$row['slug']])) {
                throw new ImportRefused("Row {$number} repeats a slug. Nothing was imported.");
            }

            $clean[$row['slug']] = [
                'name' => $row['name'],
                'website_url' => $row['website_url'],
                'primary_color' => $row['primary_color'],
                'secondary_color' => $row['secondary_color'],
                'logo_url' => $row['logo_url'],
            ];
        }

        return $clean;
    }

    /**
     * Trims text, turns empty text into null and uppercases colors. Anything that is not text stays as it is, so validation refuses it.
     *
     * @param  array<array-key, mixed>  $row
     * @return array<string, mixed>
     */
    private function normalise(array $row): array
    {
        $out = [];

        foreach (['slug', 'name', 'website_url', 'primary_color', 'secondary_color', 'logo_url'] as $field) {
            $value = $row[$field] ?? null;

            if (is_string($value)) {
                $value = trim($value);
                $value = $value === '' ? null : $value;
            }

            if ($value !== null && is_string($value) && in_array($field, ['primary_color', 'secondary_color'], true)) {
                $value = strtoupper($value);
            }

            $out[$field] = $value;
        }

        return $out;
    }

    /**
     * @param  array{name: string, website_url: string|null, primary_color: string, secondary_color: string|null, logo_url: string|null}  $row
     */
    private function differs(Brand $brand, array $row): bool
    {
        return $brand->name !== $row['name']
            || $brand->website_url !== $row['website_url']
            || strtoupper($brand->primary_color) !== $row['primary_color']
            || ($brand->secondary_color === null ? null : strtoupper($brand->secondary_color)) !== $row['secondary_color'];
    }
}
