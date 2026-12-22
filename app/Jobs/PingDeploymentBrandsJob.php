<?php

declare(strict_types=1);

namespace App\Jobs;

use App\Models\Deployment;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Bus\Dispatchable;
use Illuminate\Foundation\Queue\Queueable;
use Illuminate\Http\Client\ConnectionException;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;
use RuntimeException;

/**
 * One "brands changed" ping to one PayHub. It sends no data: PayHub answers by pulling the list itself.
 * It holds the id only, never the token. HTTPS only, no redirects, fixed log lines. A missed ping is
 * healed by PayHub's hourly pull, so three tries are enough.
 */
class PingDeploymentBrandsJob implements ShouldQueue
{
    use Dispatchable, Queueable;

    private const PATH = '/api/central/v1/brands/changed';

    public int $tries = 3;

    public int $timeout = 20;

    public bool $failOnTimeout = true;

    public function __construct(public readonly int $deploymentId) {}

    /** @return list<int> */
    public function backoff(): array
    {
        return [10, 60];
    }

    public function handle(): void
    {
        $deployment = Deployment::query()->find($this->deploymentId);

        if ($deployment === null || ! $deployment->is_active) {
            return;
        }

        $baseUrl = rtrim($deployment->base_url, '/');

        if (! str_starts_with(strtolower($baseUrl), 'https://')) {
            Log::warning('Brand ping skipped: the deployment address is not https.', ['deployment_id' => $this->deploymentId]);

            return;
        }

        try {
            $response = Http::withToken($deployment->token)
                ->acceptJson()
                ->timeout(10)
                ->connectTimeout(10)
                ->withoutRedirecting()
                ->post($baseUrl.self::PATH);
        } catch (ConnectionException) {
            throw new RuntimeException('Brand ping failed: could not connect.');
        }

        if (! $response->successful()) {
            throw new RuntimeException('Brand ping failed: PayHub answered '.$response->status().'.');
        }
    }

    public function failed(\Throwable $e): void
    {
        Log::warning($e->getMessage().' The hourly pull will catch up.', ['deployment_id' => $this->deploymentId]);
    }
}
