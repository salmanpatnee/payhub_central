<?php

declare(strict_types=1);

namespace App\Actions\Brands;

use App\Jobs\NotifyBrandsChangedJob;
use App\Models\Brand;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\DB;

/**
 * Changes a brand's name, website, colors and logo. The slug never changes.
 * Save order: store the new logo, save the row, then delete the old file. A failed save deletes the new file.
 */
class UpdateBrand
{
    public function __construct(private readonly StoreBrandLogo $logos) {}

    /**
     * @param  array{name: string, website_url: string|null, primary_color: string, secondary_color: string|null}  $data
     */
    public function handle(Brand $brand, array $data, ?UploadedFile $logo = null): Brand
    {
        $oldPath = $brand->logo_path;
        $stored = $logo === null ? [] : $this->logos->handle($logo);

        try {
            DB::transaction(fn () => $brand->update([...$data, ...$stored]));
        } catch (\Throwable $e) {
            $this->logos->delete($stored['logo_path'] ?? null);

            throw $e;
        }

        if ($stored !== []) {
            $this->logos->delete($oldPath);
        }

        NotifyBrandsChangedJob::send();

        return $brand;
    }
}
