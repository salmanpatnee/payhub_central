<?php

declare(strict_types=1);

namespace App\Actions\Deployments;

use App\Actions\Pulls\CheckSummaryReply;
use App\Actions\Pulls\FetchSummary;
use App\Models\Deployment;
use Illuminate\Contracts\Encryption\DecryptException;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Crypt;

/**
 * One live call to PayHub for a custom day range. Nothing is saved. The answer (counts and money only) is
 * cached for 60 seconds per deployment and range, failures too, so the page poll cannot flood PayHub.
 * Any non 200 or bad reply gives null ("unavailable"), never zero.
 */
class FetchRangeSummary
{
    public function __construct(
        private readonly FetchSummary $fetch,
        private readonly CheckSummaryReply $check,
    ) {}

    /**
     * @param  array{from: string, to: string}  $range
     * @return array<string, mixed>|null
     */
    public function handle(int $deploymentId, array $range): ?array
    {
        $key = "range-summary:{$deploymentId}:{$range['from']}:{$range['to']}";

        /** @var array<string, mixed>|false $window */
        $window = Cache::remember($key, 60, fn (): array|false => $this->call($deploymentId, $range) ?? false);

        return $window === false ? null : $window;
    }

    /**
     * @param  array{from: string, to: string}  $range
     * @return array<string, mixed>|null
     */
    private function call(int $deploymentId, array $range): ?array
    {
        $deployment = Deployment::query()->select(['id', 'base_url', 'token'])->whereKey($deploymentId)->first();
        $token = $deployment === null ? null : $this->readToken($deployment);

        if ($deployment === null || $token === null || $token === '') {
            return null;
        }

        $fetched = $this->fetch->handle($deployment->base_url, $token, $range);
        $reply = $fetched->status === 200 ? json_decode($fetched->body, true) : null;

        if (! is_array($reply) || ! $this->check->passes($reply, range: true)) {
            return null;
        }

        /** @var array{windows: array{custom: array<string, mixed>}} $reply */
        return $this->map($reply['windows']['custom']);
    }

    /**
     * Same keys as BuildDeploymentDetail's windows, so both pages read it the same way.
     *
     * @param  array<string, mixed>  $window
     * @return array<string, mixed>
     */
    private function map(array $window): array
    {
        /** @var array<string, int> $links */
        $links = $window['links'];
        /** @var array{paid_count: int, completed: array<string, int>, pending: array<string, int>} $money */
        $money = $window['money'];
        $customers = $window['customers'] ?? null;

        // (object) keeps an empty map as {} and a digit only currency as a key in the JSON.
        return [
            'from' => $window['from'],
            'to' => $window['to'],
            'links' => [
                'total' => $links['total'],
                'completed' => $links['completed'],
                'pending' => $links['pending'],
                'failed' => $links['failed'],
                'cancelled' => $links['cancelled'],
                'expired' => $links['expired'],
            ],
            'paidCount' => $money['paid_count'],
            'customers' => is_array($customers) ? ['new' => $customers['new'], 'existing' => $customers['existing']] : null,
            'completed' => (object) $money['completed'],
            'pending' => (object) $money['pending'],
        ];
    }

    private function readToken(Deployment $deployment): ?string
    {
        try {
            $stored = $deployment->getRawOriginal('token');

            return is_string($stored) ? Crypt::decryptString($stored) : null;
        } catch (DecryptException) {
            return null;
        }
    }
}
