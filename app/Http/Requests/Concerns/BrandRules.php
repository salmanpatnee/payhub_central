<?php

declare(strict_types=1);

namespace App\Http\Requests\Concerns;

use Illuminate\Foundation\Http\FormRequest;

/**
 * The fields staff can type for a brand, shared by add and edit. Colors are saved uppercase.
 *
 * @mixin FormRequest
 */
trait BrandRules
{
    /**
     * @return array<string, list<string>>
     */
    protected function brandRules(): array
    {
        return [
            'name' => ['required', 'string', 'max:255'],
            'website_url' => ['nullable', 'string', 'max:255', 'url:http,https'],
            'primary_color' => ['required', 'string', 'regex:/^#[0-9A-F]{6}$/'],
            'secondary_color' => ['nullable', 'string', 'regex:/^#[0-9A-F]{6}$/'],
            'logo' => ['nullable', 'file', 'mimes:jpg,jpeg,png,webp,svg', 'max:2048'],
        ];
    }

    /**
     * @return array<string, string>
     */
    protected function brandMessages(): array
    {
        return [
            'primary_color.regex' => 'Use a color like #1D4ED8.',
            'secondary_color.regex' => 'Use a color like #1D4ED8.',
        ];
    }

    protected function cleanBrand(): void
    {
        $clean = [];

        foreach (['name', 'website_url', 'primary_color', 'secondary_color'] as $field) {
            $value = $this->input($field);

            if (is_string($value)) {
                $value = trim($value);
                $clean[$field] = $value === '' ? null : $value;
            }
        }

        foreach (['primary_color', 'secondary_color'] as $field) {
            if (isset($clean[$field])) {
                $clean[$field] = strtoupper($clean[$field]);
            }
        }

        $this->merge($clean);
    }
}
