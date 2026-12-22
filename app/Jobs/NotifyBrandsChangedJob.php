<?php

declare(strict_types=1);

namespace App\Jobs;

use App\Models\Deployment;
use Illuminate\Contracts\Queue\ShouldBeUnique;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Bus\Dispatchable;
use Illuminate\Foundation\Queue\Queueable;

/**
 * Runs a few seconds after a brand changes and tells every active PayHub to pull the brand list (spec 0014).
 * Unique, so a burst of edits sends one round of pings. It holds nothing, and reads the deployments when it runs.
 */
class NotifyBrandsChangedJob implements ShouldBeUnique, ShouldQueue
{
    use Dispatchable, Queueable;

    public const WAIT_SECONDS = 5;

    public int $tries = 1;

    public int $uniqueFor = 60;

    /** Call this from the brand actions. */
    public static function send(): void
    {
        self::dispatch()->afterCommit()->delay(now()->addSeconds(self::WAIT_SECONDS));
    }

    public function handle(): void
    {
        // Removed deployments are left out by soft delete. Paused ones catch up on their next hourly pull.
        Deployment::query()->where('is_active', true)->pluck('id')
            ->each(fn (int $id) => PingDeploymentBrandsJob::dispatch($id));
    }
}
