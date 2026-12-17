<?php

declare(strict_types=1);

namespace App\Actions\Customers;

use Illuminate\Http\JsonResponse;
use UnexpectedValueException;

/**
 * Turns a PayHub customer reply into our own JSON. Only named fields are copied. Errors become a fixed
 * code with no upstream text. Every response is `no-store`, because it holds names and emails.
 */
class CustomerReplyMapper
{
    private const DEFAULT_WAIT = 30;

    private const MAX_WAIT = 60;

    public function list(CustomerReply $reply): JsonResponse
    {
        return $this->respond($reply, $this->mapList(...));
    }

    public function history(CustomerReply $reply): JsonResponse
    {
        return $this->respond($reply, $this->mapHistory(...));
    }

    /**
     * @param  callable(array<mixed>): array<string, mixed>  $map
     */
    private function respond(CustomerReply $reply, callable $map): JsonResponse
    {
        if ($reply->status === 200 && $reply->body !== null) {
            try {
                return $this->json($map($reply->body), 200);
            } catch (UnexpectedValueException) {
                return $this->error('unavailable', 503);
            }
        }

        $apiError = is_string($reply->body['error'] ?? null) ? $reply->body['error'] : null;

        return match (true) {
            $reply->status === 404 && $apiError === 'customer_not_found' => $this->error('not_found', 404),
            $reply->status === 404 && $reply->body === null => $this->error('not_enabled', 404),
            $reply->status === 422 => $this->error('invalid', 422),
            $reply->status === 429 => $this->json(['error' => 'rate_limited', 'retryAfter' => $this->wait($reply->retryAfter)], 429),
            default => $this->error('unavailable', 503),
        };
    }

    /**
     * @param  array<mixed>  $body
     * @return array<string, mixed>
     */
    private function mapList(array $body): array
    {
        $window = $this->arr($body['window'] ?? null);
        $meta = $this->arr($body['meta'] ?? null);
        $rows = [];

        foreach ($this->arr($body['data'] ?? null) as $row) {
            $row = $this->arr($row);
            $rows[] = [
                'email' => $this->str($row['email'] ?? null),
                'name' => $this->nullableStr($row['name'] ?? null),
                'isNew' => (bool) ($row['is_new'] ?? false),
                'paymentsCount' => $this->int($row['payments_count'] ?? null),
                'paid' => $this->money($row['paid'] ?? null),
                'lastPaidAt' => $this->nullableStr($row['last_paid_at'] ?? null),
            ];
        }

        return [
            'timezone' => $this->nullableStr($body['timezone'] ?? null),
            'window' => [
                'name' => $this->str($window['name'] ?? null),
                'from' => $this->nullableStr($window['from'] ?? null),
                'to' => $this->nullableStr($window['to'] ?? null),
            ],
            'rows' => $rows,
            'meta' => [
                'page' => $this->int($meta['page'] ?? null),
                'perPage' => $this->int($meta['per_page'] ?? null),
                'total' => $this->int($meta['total'] ?? null),
                'lastPage' => $this->int($meta['last_page'] ?? null),
            ],
        ];
    }

    /**
     * @param  array<mixed>  $body
     * @return array<string, mixed>
     */
    private function mapHistory(array $body): array
    {
        $customer = $this->arr($body['customer'] ?? null);
        $payments = [];

        foreach ($this->arr($body['payments'] ?? null) as $payment) {
            $payment = $this->arr($payment);
            $attempts = [];

            foreach ($this->arr($payment['attempts'] ?? null) as $attempt) {
                $attempt = $this->arr($attempt);
                $attempts[] = [
                    'at' => $this->str($attempt['at'] ?? null),
                    'status' => $this->str($attempt['status'] ?? null),
                    'reason' => $this->str($attempt['reason'] ?? null),
                ];
            }

            $payments[] = [
                'reference' => $this->str($payment['reference'] ?? null),
                'brand' => $this->nullableStr($payment['brand'] ?? null),
                'provider' => $this->nullableStr($payment['provider'] ?? null),
                'amount' => $this->int($payment['amount'] ?? null),
                'currency' => $this->str($payment['currency'] ?? null),
                'status' => $this->str($payment['status'] ?? null),
                'expired' => (bool) ($payment['expired'] ?? false),
                'createdAt' => $this->nullableStr($payment['created_at'] ?? null),
                'paidAt' => $this->nullableStr($payment['paid_at'] ?? null),
                'attemptsTotal' => $this->int($payment['attempts_total'] ?? null),
                'attempts' => $attempts,
            ];
        }

        return [
            'timezone' => $this->nullableStr($body['timezone'] ?? null),
            'customer' => [
                'email' => $this->str($customer['email'] ?? null),
                'name' => $this->nullableStr($customer['name'] ?? null),
                'paymentsCount' => $this->int($customer['payments_count'] ?? null),
                'paid' => $this->money($customer['paid'] ?? null),
                'firstPaidAt' => $this->nullableStr($customer['first_paid_at'] ?? null),
                'lastPaidAt' => $this->nullableStr($customer['last_paid_at'] ?? null),
            ],
            'paymentsTotal' => $this->int($body['payments_total'] ?? null),
            'payments' => $payments,
        ];
    }

    /**
     * Whole cents per currency code. (object) keeps an empty map as {} in the JSON.
     */
    private function money(mixed $value): object
    {
        $money = [];

        foreach ($this->arr($value) as $code => $cents) {
            $money[(string) $code] = $this->int($cents);
        }

        return (object) $money;
    }

    /**
     * @return array<mixed>
     */
    private function arr(mixed $value): array
    {
        return is_array($value) ? $value : throw new UnexpectedValueException;
    }

    private function str(mixed $value): string
    {
        return is_string($value) ? $value : throw new UnexpectedValueException;
    }

    private function nullableStr(mixed $value): ?string
    {
        return $value === null ? null : $this->str($value);
    }

    private function int(mixed $value): int
    {
        return is_int($value) ? $value : throw new UnexpectedValueException;
    }

    private function wait(?string $retryAfter): int
    {
        $value = trim((string) $retryAfter);

        if ($value === '' || ! ctype_digit($value) || strlen($value) > 4) {
            return self::DEFAULT_WAIT;
        }

        return max(1, min((int) $value, self::MAX_WAIT));
    }

    private function error(string $code, int $status): JsonResponse
    {
        return $this->json(['error' => $code], $status);
    }

    /**
     * @param  array<string, mixed>  $data
     */
    private function json(array $data, int $status): JsonResponse
    {
        return response()->json($data, $status, ['Cache-Control' => 'no-store, private']);
    }
}
