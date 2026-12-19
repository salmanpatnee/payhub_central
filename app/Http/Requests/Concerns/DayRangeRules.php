<?php

declare(strict_types=1);

namespace App\Http\Requests\Concerns;

use Carbon\CarbonImmutable;
use Closure;
use Throwable;

/**
 * The `from` and `to` day rules shared by every request that takes a date range (same rules as PayHub).
 * Both or neither, `to` not before `from`, not in the future, at most 366 days.
 */
trait DayRangeRules
{
    /**
     * @return array<string, array<int, mixed>>
     */
    protected function dayRangeRules(): array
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

                    if ($days > 366) {
                        $fail(__('Pick at most :days days.', ['days' => 366]));
                    }
                },
            ],
        ];
    }
}
