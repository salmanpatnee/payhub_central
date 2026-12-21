<?php

declare(strict_types=1);

namespace App\Http\Requests;

use App\Http\Requests\Concerns\BrandRules;
use Illuminate\Foundation\Http\FormRequest;

class StoreBrandRequest extends FormRequest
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
