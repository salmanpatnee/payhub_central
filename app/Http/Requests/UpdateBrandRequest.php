<?php

declare(strict_types=1);

namespace App\Http\Requests;

use App\Http\Requests\Concerns\BrandRules;
use Illuminate\Foundation\Http\FormRequest;

/**
 * Same fields as adding. The slug is never part of an edit.
 */
class UpdateBrandRequest extends FormRequest
{
    use BrandRules;

    /**
     * @return array<string, list<string>>
     */
    public function rules(): array
    {
        return $this->brandRules();
    }

    /**
     * @return array<string, string>
     */
    public function messages(): array
    {
        return $this->brandMessages();
    }

    protected function prepareForValidation(): void
    {
        $this->cleanBrand();
    }
}
