<?php

declare(strict_types=1);

namespace App\Http\Requests;

use Carbon\CarbonImmutable;
use Closure;
use Illuminate\Foundation\Http\FormRequest;
use Throwable;

/**
 * The optional `from` and `to` days on the Home and Deployment pages. Both or neither (same rules as PayHub).
 */
class DateRangeRequest extends FormRequest
{
    private const MAX_DAYS = 366;

    /**
     * @return array<string, array<int, mixed>>
     */
    public function rules(): array
    {
        return [
            'from' => ['nullable', 'required_with:to', 'date_format:Y-m-d'],
            'to' => [
                'nullable', 'required_with:from', 'date_format:Y-m-d', 'after_or_equal:from', 'before_or_equal:today',
                function (string $attribute, mixed $value, Closure $fail): void {
                    $from = $this->input('from');

                    if (! is_string($from) || ! is_string($value)) {
                        return;
                    }

                    try {
                        $days = CarbonImmutable::parse($from)->diffInDays(CarbonImmutable::parse($value)) + 1;
                    } catch (Throwable) {
                        return;
                    }

                    if ($days > self::MAX_DAYS) {
                        $fail(__('Pick at most :days days.', ['days' => self::MAX_DAYS]));
                    }
                },
            ],
        ];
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
