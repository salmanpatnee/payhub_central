<?php

declare(strict_types=1);

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class CustomerHistoryRequest extends FormRequest
{
    /**
     * Only the body counts, so an email sent in the URL is refused instead of used.
     *
     * @return array<string, mixed>
     */
    public function validationData(): array
    {
        return $this->request->all();
    }

    /**
     * @return array<string, array<int, string>>
     */
    public function rules(): array
    {
        return [
            'email' => ['required', 'string', 'email', 'max:254'],
        ];
    }
}
