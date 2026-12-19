<?php

declare(strict_types=1);

namespace App\Http\Requests;

use App\Http\Requests\Concerns\DayRangeRules;
use Illuminate\Foundation\Http\FormRequest;

class CustomerListRequest extends FormRequest
{
    use DayRangeRules;

    /**
     * @return array<string, array<int, mixed>>
     */
    public function rules(): array
    {
        return $this->dayRangeRules() + [
            'window' => ['nullable', 'in:today,this_month,last_30_days,all_time'],
            'type' => ['nullable', 'in:all,new,existing'],
            'search' => ['nullable', 'string', 'max:100'],
            'page' => ['nullable', 'integer', 'min:1'],
            'per_page' => ['nullable', 'integer', 'min:1', 'max:100'],
        ];
    }
}
