<script setup lang="ts">
import { Head, Link, usePoll } from '@inertiajs/vue3';
import { Inbox } from '@lucide/vue';
import { computed, ref, watch } from 'vue';
import DeploymentCard from '@/components/DeploymentCard.vue';
import DateRangePicker from '@/components/DateRangePicker.vue';
import EmptyState from '@/components/EmptyState.vue';
import PageHeader from '@/components/PageHeader.vue';
import { Button } from '@/components/ui/button';
import { formatMoney } from '@/lib/formatMoney';
import { formatDayRange } from '@/lib/formatWindowRange';
import { dashboard } from '@/routes';
import { index } from '@/routes/deployments';
import type {
    DateRange,
    DeploymentCard as DeploymentCardData,
    PeriodChoice,
    PeriodKey,
} from '@/types';

const props = defineProps<{
    deployments: DeploymentCardData[];
    // The picked day range, if any. Its numbers are fetched live.
    range: DateRange | null;
}>();

const basePeriods: { key: PeriodChoice; label: string; empty: string }[] = [
    { key: 'today', label: 'Today', empty: 'No payments today' },
    { key: 'thisMonth', label: 'This month', empty: 'No payments this month' },
    {
        key: 'last30Days',
        label: 'Last 30 days',
        empty: 'No payments in the last 30 days',
    },
];

// The Custom tab only exists while a range is picked.
const periods = computed(() =>
    props.range
        ? [
              ...basePeriods,
              {
                  key: 'custom' as const,
                  label:
                      formatDayRange(props.range.from, props.range.to) ??
                      'Custom',
                  empty: 'No payments in this range',
              },
          ]
        : basePeriods,
);

// Kept in the page only: the three saved periods are already in the data, so
// switching makes no request and a poll does not reset it. A picked range
// (it lives in the URL) selects Custom, and clearing it goes back to Today.
const period = ref<PeriodChoice>(props.range ? 'custom' : 'today');
watch(
    () => props.range,
    (range) => {
        period.value = range ? 'custom' : 'today';
    },
);
const current = computed(
    () =>
        periods.value.find((option) => option.key === period.value) ??
        periods.value[0],
);

function statsFor(card: DeploymentCardData, key: PeriodChoice) {
    return key === 'custom' ? card.custom : (card.periods?.[key] ?? null);
}

// Most links first for the chosen period. Cards with no numbers go last,
// never counted as zero. Ties keep the server's name order (sort is stable).
const sortedDeployments = computed(() =>
    [...props.deployments].sort((a, b) => {
        const linksA = statsFor(a, period.value)?.links.total ?? null;
        const linksB = statsFor(b, period.value)?.links.total ?? null;

        if (linksA === null || linksB === null) {
            return (linksA === null ? 1 : 0) - (linksB === null ? 1 : 0);
        }

        return linksB - linksA;
    }),
);

// Cards with no live numbers for the range are left out of the totals, never counted as zero.
const missingCount = computed(() =>
    period.value === 'custom'
        ? props.deployments.filter((card) => card.custom === null).length
        : 0,
);

// Paid money per currency across all deployments. Never adds across currencies.
const totals = computed(() => {
    const paid: Record<string, number> = {};
    let payments = 0;

    for (const card of props.deployments) {
        const stats = statsFor(card, period.value);

        if (!stats) {
            continue;
        }

        payments += stats.paidCount;

        for (const [code, cents] of Object.entries(stats.completed)) {
            paid[code] = (paid[code] ?? 0) + cents;
        }
    }

    return {
        payments,
        paid: Object.entries(paid)
            .map(([code, cents]) => formatMoney(cents, code))
            .sort((a, b) => a.code.localeCompare(b.code)),
    };
});

// Reload only the cards, quietly, once a minute.
usePoll(60000, { only: ['deployments'] });

defineOptions({
    layout: {
        breadcrumbs: [
            {
                title: 'Dashboard',
                href: dashboard(),
            },
        ],
    },
});
</script>

<template>
    <Head title="Dashboard" />

    <div class="mx-auto w-full max-w-7xl space-y-6 p-4 md:p-6">
        <PageHeader title="Dashboard">
            <template v-if="deployments.length > 0" #actions>
                <div
                    role="group"
                    aria-label="Period"
                    class="inline-flex w-full gap-0.5 rounded-xl border border-border bg-card p-1 shadow-sm sm:w-auto"
                >
                    <button
                        v-for="option in periods"
                        :key="option.key"
                        type="button"
                        :aria-pressed="period === option.key"
                        class="flex-1 rounded-lg px-4 py-1.5 text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring focus-visible:outline-none aria-pressed:bg-linear-to-br aria-pressed:from-brand-from aria-pressed:to-brand-to aria-pressed:text-white aria-pressed:shadow-sm sm:flex-none"
                        @click="period = option.key"
                    >
                        {{ option.label }}
                    </button>
                </div>
            </template>
        </PageHeader>

        <DateRangePicker v-if="deployments.length > 0" :range="range" />

        <EmptyState
            v-if="deployments.length === 0"
            :icon="Inbox"
            title="No active deployments"
            description="Add a PayHub deployment, or switch one to active, to see its payment numbers here."
        >
            <template #actions>
                <Button as-child>
                    <Link :href="index()">Manage deployments</Link>
                </Button>
            </template>
        </EmptyState>

        <template v-else>
            <div
                class="grid grid-cols-1 gap-3.5 sm:grid-cols-[repeat(auto-fit,minmax(14rem,1fr))]"
            >
                <div
                    v-for="money in totals.paid"
                    :key="money.code"
                    class="flex items-center gap-3 rounded-2xl border border-border bg-card px-4 py-3.5 shadow-sm"
                >
                    <span
                        class="grid size-10 shrink-0 place-items-center rounded-xl bg-info-soft text-xs font-bold text-info"
                    >
                        {{ money.code }}
                    </span>
                    <div class="min-w-0">
                        <p class="text-xs text-muted-foreground">
                            Paid, all deployments
                        </p>
                        <p
                            class="text-2xl leading-tight font-bold tracking-tight tabular-nums"
                        >
                            {{ money.amount }}
                        </p>
                    </div>
                </div>
                <div
                    class="flex items-center gap-3 rounded-2xl border border-border bg-card px-4 py-3.5 shadow-sm"
                >
                    <span
                        class="grid size-10 shrink-0 place-items-center rounded-xl bg-primary/10 text-xs font-bold text-primary"
                    >
                        #
                    </span>
                    <div class="min-w-0">
                        <p class="text-xs text-muted-foreground">Payments</p>
                        <p
                            class="text-2xl leading-tight font-bold tracking-tight tabular-nums"
                        >
                            {{ totals.payments }}
                        </p>
                    </div>
                </div>
            </div>

            <p
                v-if="missingCount > 0"
                class="rounded-xl bg-muted px-4 py-3 text-sm text-muted-foreground"
                role="status"
            >
                {{ missingCount }}
                {{ missingCount === 1 ? 'deployment has' : 'deployments have' }}
                no live numbers for this range (not answering). The totals above
                leave
                {{ missingCount === 1 ? 'it' : 'them' }} out.
            </p>

            <div class="grid grid-cols-1 gap-4 lg:grid-cols-2">
                <DeploymentCard
                    v-for="card in sortedDeployments"
                    :key="card.id"
                    :card="card"
                    :period="period"
                    :period-label="current.label"
                    :empty-line="current.empty"
                />
            </div>
            <p class="text-xs text-muted-foreground">
                Links are counted by the date they were created. Money is
                counted by the date it was paid. Each currency is shown on its
                own.
            </p>
        </template>
    </div>
</template>
