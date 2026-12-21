<?php

declare(strict_types=1);

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Carbon;

/**
 * A brand shared by every deployment. There is no soft delete: archiving is the only way a brand leaves the pickers.
 *
 * @property int $id
 * @property string $name
 * @property string $slug
 * @property string|null $website_url
 * @property string|null $logo_path
 * @property string|null $logo_hash
 * @property string $primary_color
 * @property string|null $secondary_color
 * @property Carbon|null $archived_at
 * @property Carbon|null $created_at
 * @property Carbon|null $updated_at
 */
#[Fillable(['name', 'slug', 'website_url', 'logo_path', 'logo_hash', 'primary_color', 'secondary_color', 'archived_at'])]
class Brand extends Model
{
    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'archived_at' => 'datetime',
        ];
    }
}
