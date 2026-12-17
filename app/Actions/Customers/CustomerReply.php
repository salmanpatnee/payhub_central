<?php

declare(strict_types=1);

namespace App\Actions\Customers;

/**
 * What PayHub answered to a customer call. `status` is null when no answer came (network or timeout).
 */
final class CustomerReply
{
    /**
     * @param  array<mixed>|null  $body  the decoded JSON object, or null when there was none
     */
    public function __construct(
        public readonly ?int $status,
        public readonly ?array $body,
        public readonly ?string $retryAfter,
    ) {}
}
