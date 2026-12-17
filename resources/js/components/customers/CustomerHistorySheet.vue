<script setup lang="ts">
import { Ban, Check, ChevronDown, Clock, TriangleAlert, X } from '@lucide/vue';
import { computed, onBeforeUnmount, ref, watch } from 'vue';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
    Collapsible,
    CollapsibleContent,
    CollapsibleTrigger,
} from '@/components/ui/collapsible';
import {
    Sheet,
    SheetContent,
    SheetDescription,
    SheetHeader,
    SheetTitle,
} from '@/components/ui/sheet';
import { Skeleton } from '@/components/ui/skeleton';
import { useCustomerHistory } from '@/composables/useCustomerHistory';
import {
    attemptStatus,
    paidCurrencies,
    paymentStatus,
} from '@/lib/customerLabels';
import { formatMoney } from '@/lib/formatMoney';
import { formatDateTime } from '@/lib/formatRelative';
import type { CustomerPayment } from '@/types';
import type { Component } from 'vue';

const props = defineProps<{
    // Path of the history call (POST).
    url: string;
    // The customer to show, or null when closed.
    email: string | null;
    // The list's timezone, used until the history reply brings its own.
    timezone: string | null;
}>();

const emit = defineEmits<{ close: [] }>();

const history = useCustomerHistory(props.url);

watch(
    () => props.email,
    (email) => {
        if (email === null) {
            history.close();
        } else {
            history.open(email);
        }
    },
    { immediate: true },
);

onBeforeUnmount(() => history.close());

const tz = computed(() => history.data.value?.timezone ?? props.timezone);
const customer = computed(() => history.data.value?.customer ?? null);
const paid = computed(() =>
    Object.fromEntries(paidCurrencies(customer.value?.paid ?? {})),
);
const firstLoad = computed(
    () => history.loading.value && history.data.value === null,
);

// Why a failed or cancelled payment ended: the newest attempt's label, as sent.
function whyText(payment: CustomerPayment): string | null {
    if (payment.status !== 'failed' && payment.status !== 'cancelled') {
        return null;
    }

    return payment.attempts[0]?.reason ?? null;
}

const payments = computed(() => history.data.value?.payments ?? []);
const failedCount = computed(
    () => payments.value.filter((p) => p.status === 'failed').length,
);

// Filter chips only narrow the payments already loaded. Only statuses that
// exist are offered.
const filter = ref('all');
const chips = computed(() => {
    const counts = new Map<string, number>();

    for (const payment of payments.value) {
        counts.set(payment.status, (counts.get(payment.status) ?? 0) + 1);
    }

    return [
        { key: 'all', label: 'All', count: payments.value.length },
        ...['completed', 'failed', 'pending', 'cancelled']
            .filter((key) => counts.has(key))
            .map((key) => ({
                key,
                label: paymentStatus(key).label,
                count: counts.get(key) ?? 0,
            })),
    ];
});
const activeFilter = computed(() =>
    chips.value.some((chip) => chip.key === filter.value)
        ? filter.value
        : 'all',
);
const visible = computed(() =>
    activeFilter.value === 'all'
        ? payments.value
        : payments.value.filter((p) => p.status === activeFilter.value),
);

const nodeIcons: Record<string, Component> = {
    completed: Check,
    failed: X,
    pending: Clock,
    cancelled: Ban,
};
const nodeClasses: Record<string, string> = {
    completed: 'bg-success-soft text-success ring-success-border',
    failed: 'bg-danger-soft text-danger ring-danger-border',
    pending: 'bg-warning-soft text-warning ring-warning-border',
};
const dotClasses: Record<string, string> = {
    success: 'bg-success',
    danger: 'bg-danger',
    warning: 'bg-warning',
    neutral: 'bg-muted-foreground',
};

function nodeIcon(status: string): Component {
    return nodeIcons[status] ?? Ban;
}

function nodeClass(status: string): string {
    return nodeClasses[status] ?? 'bg-muted text-muted-foreground ring-border';
}

function dotClass(status: string): string {
    return dotClasses[attemptStatus(status).variant] ?? dotClasses.neutral;
}

const muted = (status: string) =>
    status === 'pending' || status === 'cancelled';
const label =
    'text-[11px] font-semibold tracking-widest text-muted-foreground uppercase';
const box =
    'rounded-xl border border-dashed border-border p-6 text-sm text-muted-foreground';
</script>

<template>
    <Sheet
        :open="email !== null"
        @update:open="(open: boolean) => !open && emit('close')"
    >
        <SheetContent
            side="right"
            class="w-full gap-0 overflow-y-auto sm:max-w-xl"
        >
            <SheetHeader
                class="gap-0 border-b border-border/60 bg-gradient-to-b from-brand-from/10 to-transparent p-5 pr-12"
            >
                <SheetTitle
                    class="text-[22px] leading-tight font-bold break-words"
                >
                    {{ customer?.name ?? email ?? 'Customer' }}
                </SheetTitle>
                <SheetDescription class="break-all">
                    {{ email }}
                </SheetDescription>

                <template v-if="customer">
                    <ul
                        class="mt-4 flex flex-wrap gap-2"
                        aria-label="Paid, all time"
                    >
                        <li
                            v-for="[code, cents] in Object.entries(paid)"
                            :key="code"
                            class="flex items-baseline gap-2 rounded-xl bg-card px-3 py-2 ring-1 ring-border ring-inset"
                        >
                            <span
                                class="text-[11px] font-bold tracking-widest text-muted-foreground uppercase"
                                >{{ code }}</span
                            >
                            <span class="text-lg font-semibold tabular-nums">{{
                                formatMoney(cents, code).amount
                            }}</span>
                        </li>
                        <li
                            v-if="Object.keys(paid).length === 0"
                            class="text-sm text-muted-foreground"
                        >
                            Nothing paid yet
                        </li>
                    </ul>
                    <dl
                        class="mt-3 grid grid-cols-[auto_1fr_1fr] rounded-xl bg-muted text-sm tabular-nums"
                    >
                        <div class="px-4 py-2.5">
                            <dt :class="label">Completed</dt>
                            <dd
                                class="mt-0.5 text-xl leading-tight font-semibold"
                            >
                                {{ customer.paymentsCount }}
                            </dd>
                        </div>
                        <div class="border-l border-border px-4 py-2.5">
                            <dt :class="label">First paid</dt>
                            <dd class="mt-0.5 font-semibold">
                                {{ formatDateTime(customer.firstPaidAt, tz) }}
                            </dd>
                        </div>
                        <div class="border-l border-border px-4 py-2.5">
                            <dt :class="label">Last paid</dt>
                            <dd class="mt-0.5 font-semibold">
                                {{ formatDateTime(customer.lastPaidAt, tz) }}
                            </dd>
                        </div>
                    </dl>

                    <p
                        v-if="failedCount > 0"
                        class="mt-3 flex items-center gap-2 rounded-xl bg-danger-soft px-3 py-2 text-sm font-semibold text-danger ring-1 ring-danger-border ring-inset"
                    >
                        <TriangleAlert
                            class="size-4 shrink-0"
                            aria-hidden="true"
                        />
                        {{ failedCount }} failed
                        {{ failedCount === 1 ? 'payment' : 'payments' }}. See
                        why below.
                    </p>
                </template>
            </SheetHeader>

            <div class="space-y-4 p-4">
                <div v-if="firstLoad" class="space-y-3" aria-busy="true">
                    <span class="sr-only">Loading history</span>
                    <Skeleton class="h-16 w-full" />
                    <Skeleton v-for="n in 4" :key="n" class="h-14 w-full" />
                </div>

                <p
                    v-else-if="history.error.value === 'not_enabled'"
                    :class="box"
                >
                    Customer details are not enabled on this deployment
                </p>

                <p v-else-if="history.error.value === 'not_found'" :class="box">
                    No payments were found for this customer.
                </p>

                <div
                    v-else-if="!history.data.value"
                    :class="[box, 'space-y-3']"
                >
                    <p>
                        {{
                            history.waiting.value > 0
                                ? `Too many requests. Trying again in ${history.waiting.value} seconds.`
                                : 'The history could not be loaded. PayHub is not answering.'
                        }}
                    </p>
                    <Button
                        v-if="
                            history.waiting.value === 0 && history.error.value
                        "
                        size="sm"
                        variant="outline"
                        @click="history.retry()"
                    >
                        Try again
                    </Button>
                </div>

                <template v-else-if="customer">
                    <p
                        v-if="history.stale.value"
                        role="status"
                        class="flex flex-wrap items-center gap-3 rounded-lg bg-warning-soft px-3 py-2 text-sm text-warning ring-1 ring-warning-border ring-inset"
                    >
                        <span
                            >PayHub is not answering. Showing older data.</span
                        >
                        <Button
                            size="sm"
                            variant="outline"
                            @click="history.retry()"
                        >
                            Try again
                        </Button>
                    </p>

                    <section class="space-y-3" aria-labelledby="payments-title">
                        <div
                            class="flex flex-wrap items-baseline justify-between gap-2"
                        >
                            <h3
                                id="payments-title"
                                class="text-sm font-semibold"
                            >
                                Payments, all time, all statuses
                            </h3>
                            <p
                                v-if="
                                    history.data.value.paymentsTotal >
                                    payments.length
                                "
                                class="text-sm text-muted-foreground tabular-nums"
                            >
                                Showing {{ payments.length }} of
                                {{ history.data.value.paymentsTotal }}
                            </p>
                        </div>

                        <div
                            class="sticky top-0 z-10 -mx-4 flex gap-1.5 overflow-x-auto border-y border-border/60 bg-background/95 px-4 py-2.5 backdrop-blur"
                            role="group"
                            aria-label="Filter payments by status"
                        >
                            <button
                                v-for="chip in chips"
                                :key="chip.key"
                                type="button"
                                :aria-pressed="activeFilter === chip.key"
                                :class="[
                                    'flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-semibold outline-none focus-visible:ring-[3px] focus-visible:ring-ring',
                                    activeFilter === chip.key
                                        ? 'bg-gradient-to-br from-brand-from to-brand-to text-white'
                                        : 'bg-card text-muted-foreground ring-1 ring-border ring-inset hover:text-foreground',
                                ]"
                                @click="filter = chip.key"
                            >
                                {{ chip.label }}
                                <span
                                    :class="[
                                        'rounded-full px-1.5 text-xs tabular-nums',
                                        activeFilter === chip.key
                                            ? 'bg-white/25'
                                            : 'bg-muted',
                                    ]"
                                    >{{ chip.count }}</span
                                >
                            </button>
                        </div>

                        <ol class="pt-1">
                            <li
                                v-for="payment in visible"
                                :key="payment.reference"
                                class="group/item relative grid grid-cols-[2.125rem_1fr] gap-3 pb-4"
                            >
                                <span
                                    :class="[
                                        'relative z-[1] grid size-[2.125rem] place-items-center rounded-full ring-1 ring-inset',
                                        nodeClass(payment.status),
                                    ]"
                                >
                                    <component
                                        :is="nodeIcon(payment.status)"
                                        class="size-3.5"
                                        aria-hidden="true"
                                    />
                                </span>

                                <div class="min-w-0">
                                    <p
                                        class="mt-1.5 mb-1.5 text-[11.5px] font-semibold tracking-wide text-muted-foreground uppercase tabular-nums"
                                    >
                                        {{
                                            formatDateTime(
                                                payment.paidAt ??
                                                    payment.createdAt,
                                                tz,
                                            )
                                        }}
                                    </p>
                                    <Collapsible
                                        :class="[
                                            'overflow-hidden rounded-xl bg-card ring-1 ring-inset',
                                            payment.status === 'failed'
                                                ? 'ring-danger-border'
                                                : 'ring-border',
                                        ]"
                                    >
                                        <div class="space-y-1 p-3.5">
                                            <div
                                                class="flex items-start justify-between gap-3"
                                            >
                                                <span
                                                    class="flex flex-wrap items-center gap-2"
                                                >
                                                    <span
                                                        class="font-semibold tabular-nums"
                                                        >{{
                                                            payment.reference
                                                        }}</span
                                                    >
                                                    <Badge
                                                        :variant="
                                                            paymentStatus(
                                                                payment.status,
                                                            ).variant
                                                        "
                                                    >
                                                        {{
                                                            paymentStatus(
                                                                payment.status,
                                                            ).label
                                                        }}
                                                    </Badge>
                                                    <Badge
                                                        v-if="payment.expired"
                                                        variant="neutral"
                                                    >
                                                        Expired
                                                    </Badge>
                                                </span>
                                                <span
                                                    :class="[
                                                        'shrink-0 text-right text-lg leading-tight tabular-nums',
                                                        muted(payment.status)
                                                            ? 'font-medium text-muted-foreground'
                                                            : 'font-semibold',
                                                    ]"
                                                >
                                                    <span
                                                        class="mr-1 text-[11px] font-bold tracking-widest text-muted-foreground uppercase"
                                                        >{{
                                                            payment.currency
                                                        }}</span
                                                    >{{
                                                        formatMoney(
                                                            payment.amount,
                                                            payment.currency,
                                                        ).amount
                                                    }}
                                                </span>
                                            </div>
                                            <dl
                                                class="mt-2 grid grid-cols-3 gap-3 text-sm tabular-nums"
                                            >
                                                <div class="min-w-0">
                                                    <dt :class="label">
                                                        Merchant
                                                    </dt>
                                                    <dd
                                                        class="mt-0.5 font-medium break-words"
                                                    >
                                                        {{
                                                            payment.brand ?? '—'
                                                        }}
                                                    </dd>
                                                </div>
                                                <div>
                                                    <dt :class="label">
                                                        Created
                                                    </dt>
                                                    <dd
                                                        class="mt-0.5 font-medium"
                                                    >
                                                        {{
                                                            formatDateTime(
                                                                payment.createdAt,
                                                                tz,
                                                            )
                                                        }}
                                                    </dd>
                                                </div>
                                                <div>
                                                    <dt :class="label">Paid</dt>
                                                    <dd
                                                        class="mt-0.5 font-medium"
                                                    >
                                                        {{
                                                            formatDateTime(
                                                                payment.paidAt,
                                                                tz,
                                                            )
                                                        }}
                                                    </dd>
                                                </div>
                                            </dl>
                                            <p
                                                v-if="whyText(payment)"
                                                class="mt-2 flex items-baseline gap-2 rounded-lg bg-danger-soft px-2.5 py-2 text-sm text-danger"
                                            >
                                                <span
                                                    class="text-[11px] font-bold tracking-widest uppercase"
                                                    >Why</span
                                                >
                                                <span>{{
                                                    whyText(payment)
                                                }}</span>
                                            </p>
                                        </div>

                                        <CollapsibleTrigger as-child>
                                            <button
                                                type="button"
                                                class="group flex w-full items-center justify-between border-t border-border/60 bg-muted/40 px-3.5 py-2 text-sm font-semibold text-muted-foreground outline-none hover:bg-muted hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring focus-visible:ring-inset"
                                            >
                                                <span class="tabular-nums">
                                                    {{ payment.attemptsTotal }}
                                                    {{
                                                        payment.attemptsTotal ===
                                                        1
                                                            ? 'attempt'
                                                            : 'attempts'
                                                    }}
                                                </span>
                                                <ChevronDown
                                                    class="size-4 transition-transform group-data-[state=open]:rotate-180"
                                                    aria-hidden="true"
                                                />
                                            </button>
                                        </CollapsibleTrigger>
                                        <CollapsibleContent>
                                            <div
                                                class="space-y-2 border-t border-border/60 p-3.5"
                                            >
                                                <p
                                                    v-if="
                                                        payment.attempts
                                                            .length === 0
                                                    "
                                                    class="text-sm text-muted-foreground"
                                                >
                                                    No attempts recorded.
                                                </p>
                                                <template v-else>
                                                    <p
                                                        v-if="
                                                            payment.attemptsTotal >
                                                            payment.attempts
                                                                .length
                                                        "
                                                        class="inline-block rounded-lg bg-info-soft px-2.5 py-1 text-xs font-semibold text-info tabular-nums"
                                                    >
                                                        Showing
                                                        {{
                                                            payment.attempts
                                                                .length
                                                        }}
                                                        of
                                                        {{
                                                            payment.attemptsTotal
                                                        }}
                                                    </p>
                                                    <ol>
                                                        <li
                                                            v-for="(
                                                                attempt, index
                                                            ) in payment.attempts"
                                                            :key="`${attempt.at}-${index}`"
                                                            class="group/step relative space-y-0.5 pb-3 pl-6 last:pb-0"
                                                        >
                                                            <span
                                                                class="absolute top-3.5 -bottom-0.5 left-1 w-px bg-border group-last/step:hidden"
                                                                aria-hidden="true"
                                                            />
                                                            <span
                                                                :class="[
                                                                    'absolute top-1 left-0 size-2.5 rounded-full ring-[3px] ring-card',
                                                                    dotClass(
                                                                        attempt.status,
                                                                    ),
                                                                ]"
                                                                aria-hidden="true"
                                                            />
                                                            <p
                                                                class="flex flex-wrap items-center gap-2"
                                                            >
                                                                <Badge
                                                                    :variant="
                                                                        attemptStatus(
                                                                            attempt.status,
                                                                        )
                                                                            .variant
                                                                    "
                                                                >
                                                                    {{
                                                                        attemptStatus(
                                                                            attempt.status,
                                                                        ).label
                                                                    }}
                                                                </Badge>
                                                                <span
                                                                    class="text-xs text-muted-foreground tabular-nums"
                                                                >
                                                                    {{
                                                                        formatDateTime(
                                                                            attempt.at,
                                                                            tz,
                                                                        )
                                                                    }}
                                                                </span>
                                                            </p>
                                                            <p class="text-sm">
                                                                {{
                                                                    attempt.reason
                                                                }}
                                                            </p>
                                                        </li>
                                                    </ol>
                                                </template>
                                            </div>
                                        </CollapsibleContent>
                                    </Collapsible>
                                </div>
                            </li>
                        </ol>
                    </section>
                </template>
            </div>
        </SheetContent>
    </Sheet>
</template>
