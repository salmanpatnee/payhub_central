<?php

declare(strict_types=1);

namespace App\Http\Requests;

use App\Http\Requests\Concerns\DayRangeRules;
use Illuminate\Foundation\Http\FormRequest;

/**
 * The optional `from` and `to` days on the Home and Deployment pages. Both or neither (same rules as PayHub).
 */
class DateRangeRequest extends FormRequest
{
    use DayRangeRules;

    /**
     * @return array<string, array<int, mixed>>
     */
    public function rules(): array
    {
        return $this->dayRangeRules();
    }

    /**
     * @return array{from: string, to: string}|null
     */
    public function range(): ?array
    {
        $data = $this->validated();

        if (! is_string($data['from'] ?? null) || ! is_string($data['to'] ?? null)) {
            return null;
        }

        return ['from' => $data['from'], 'to' => $data['to']];
    }
}
