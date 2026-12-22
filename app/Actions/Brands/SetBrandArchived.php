<?php

declare(strict_types=1);

namespace App\Actions\Brands;

use App\Jobs\NotifyBrandsChangedJob;
use App\Models\Brand;

/**
 * Archives or restores a brand. It takes the wanted state, not a flip, so a double click changes nothing more.
 * There is no delete anywhere.
 */
class SetBrandArchived
{
    public function handle(Brand $brand, bool $archived): void
    {
        if ($archived === ($brand->archived_at !== null)) {
            return;
        }

        $brand->update(['archived_at' => $archived ? now() : null]);

        NotifyBrandsChangedJob::send();
    }
}
