<?php

declare(strict_types=1);

namespace App\Actions\Home;

use App\Actions\Deployments\DeploymentStatus;
use App\Actions\Deployments\FetchRangeSummary;
use App\Enums\AmountKind;
use App\Enums\WindowName;
use App\Models\Deployment;
use App\Models\Pull;
use App\Models\PullWindow;

/**
 * Turns every deployment into a small array of safe display values for the Home page.
 * Only named fields are copied out, so no token, full URL or raw reply can reach the browser.
 */
class BuildDeploymentCards
{
    /** Key the page uses, mapped to the window it comes from. */
    private const PERIODS = [
        'today' => WindowName::Today,
        'thisMonth' => WindowName::ThisMonth,
        'last30Days' => WindowName::Last30Days,
    ];

    public function __construct(
        private readonly DeploymentStatus $status,
        private readonly FetchRangeSummary $range,
    ) {}

    /**
     * @param  array{from: string, to: string}|null  $range  A custom day range, fetched live for active deployments.
     * @return list<array{
     *     id: int,
     *     name: string,
     *     href: string,
     *     domain: string|null,
     *     state: string,
     *     reason: string|null,
     *     updatedAt: string|null,
     *     timezone: string|null,
     *     periods: array<string, array{
     *         links: array{total: int, pending: int, completed: int, failed: int, expired: int},
     *         paidCount: int,
     *         customers: array{new: int, existing: int}|null,
     *         completed: object,
     *         pending: object,
     *     }>|null,
     *     custom: array<string, mixed>|null,
     * }>
     */
    public function handle(?array $range = null): array
    {
        $pullColumns = [
            'pulls.id', 'pulls.deployment_id', 'pulls.pulled_at', 'pulls.status', 'pulls.timezone', 'pulls.failure_message',
        ];

        $deployments = Deployment::query()
            ->select(['id', 'name', 'slug', 'base_url', 'is_active'])
            ->with([
                'latestPull' => fn ($query) => $query->select($pullColumns),
                'latestGoodPull' => fn ($query) => $query->select($pullColumns)->with([
                    'windows' => fn ($windows) => $windows
                        ->whereIn('name', array_map(fn (WindowName $name): string => $name->value, self::PERIODS))
                        ->with('amounts'),
                ]),
            ])
            ->orderBy('name')
            ->orderBy('id')
            ->get();

        return array_values($deployments->map(function (Deployment $deployment) use ($range): array {
            $latest = $deployment->latestPull;
            $good = $deployment->latestGoodPull;
            $state = $this->status->state($deployment, $latest);

            return [
                'id' => $deployment->id,
                'name' => $deployment->name,
                // The slug leaves PHP only here, as a ready made path, carrying the picked range as ?from=&to= (spec 0009).
                'href' => route('deployments.show', ['deployment' => $deployment->slug] + ($range ?? []), false),
                'domain' => $this->status->domain($deployment->base_url),
                'state' => $state,
                'reason' => $this->status->reason($state, $latest),
                'updatedAt' => $good?->pulled_at->toIso8601String(),
                'timezone' => $good?->timezone,
                'periods' => $good ? $this->periods($good) : null,
                // Null means no live numbers for the range (paused, or PayHub did not answer). Never zero.
                'custom' => $range !== null && $deployment->is_active ? $this->range->handle($deployment->id, $range) : null,
            ];
        })->all());
    }

    /**
     * @return array<string, array{
     *     links: array{total: int, pending: int, completed: int, failed: int, expired: int},
     *     paidCount: int,
     *     customers: array{new: int, existing: int}|null,
     *     completed: object,
     *     pending: object,
     * }>
     */
    private function periods(Pull $good): array
    {
        $periods = [];

        foreach (self::PERIODS as $key => $name) {
            $window = $good->windows->first(fn (PullWindow $w): bool => $w->name === $name);
            $periods[$key] = $this->period($window);
        }

        return $periods;
    }

    /**
     * @return array{
     *     links: array{total: int, pending: int, completed: int, failed: int, expired: int},
     *     paidCount: int,
     *     customers: array{new: int, existing: int}|null,
     *     completed: object,
     *     pending: object,
     * }
     */
    private function period(?PullWindow $window): array
    {
        $money = [AmountKind::Completed->value => [], AmountKind::Pending->value => []];

        if ($window !== null) {
            foreach ($window->amounts as $amount) {
                $money[$amount->kind->value][$amount->currency] = $amount->cents;
            }
        }

        // (object) keeps an empty map as {} and a digit only currency as a key in the JSON.
        return [
            'links' => [
                'total' => $window->links_total ?? 0,
                'pending' => $window->links_pending ?? 0,
                'completed' => $window->links_completed ?? 0,
                'failed' => $window->links_failed ?? 0,
                'expired' => $window->links_expired ?? 0,
            ],
            'paidCount' => $window->paid_count ?? 0,
            // Null when the deployment did not send the split. Never shown as zero.
            'customers' => $window?->customers_new !== null && $window->customers_existing !== null
                ? ['new' => $window->customers_new, 'existing' => $window->customers_existing]
                : null,
            'completed' => (object) $money[AmountKind::Completed->value],
            'pending' => (object) $money[AmountKind::Pending->value],
        ];
    }
}
