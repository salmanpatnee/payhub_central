<script setup lang="ts">
import { ChevronDown } from '@lucide/vue';
import { computed, onBeforeUnmount, watch } from 'vue';
import MoneyByCurrency from '@/components/MoneyByCurrency.vue';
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

const eyebrow =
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
            <SheetHeader class="border-b border-border/60">
                <SheetTitle class="break-words">
                    {{ customer?.name ?? email ?? 'Customer' }}
                </SheetTitle>
                <SheetDescription class="break-all">
                    {{ email }}
                </SheetDescription>
            </SheetHeader>

            <div class="space-y-5 p-4">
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

                    <section class="space-y-3" aria-labelledby="lifetime-title">
                        <h3 id="lifetime-title" :class="eyebrow">
                            Paid, all time
                        </h3>
                        <MoneyByCurrency :amounts="paid" />
                        <p class="text-sm text-muted-foreground tabular-nums">
                            <span class="font-semibold text-foreground">{{
                                customer.paymentsCount
                            }}</span>
                            completed
                            {{
                                customer.paymentsCount === 1
                                    ? 'payment'
                                    : 'payments'
                            }}, all time
                        </p>
                        <dl class="grid grid-cols-2 gap-3 text-sm">
                            <div>
                                <dt class="text-muted-foreground">
                                    First paid
                                </dt>
                                <dd class="font-medium tabular-nums">
                                    {{
                                        formatDateTime(customer.firstPaidAt, tz)
                                    }}
                                </dd>
                            </div>
                            <div>
                                <dt class="text-muted-foreground">Last paid</dt>
                                <dd class="font-medium tabular-nums">
                                    {{
                                        formatDateTime(customer.lastPaidAt, tz)
                                    }}
                                </dd>
                            </div>
                        </dl>
                        <p class="text-xs text-muted-foreground">
                            Times are in {{ tz ?? 'UTC' }}.
                        </p>
                    </section>

                    <section class="space-y-3" aria-labelledby="payments-title">
                        <h3 id="payments-title" :class="eyebrow">
                            Payments, all time, all statuses
                        </h3>
                        <p
                            v-if="
                                history.data.value.paymentsTotal >
                                history.data.value.payments.length
                            "
                            class="text-sm text-muted-foreground tabular-nums"
                        >
                            Showing {{ history.data.value.payments.length }} of
                            {{ history.data.value.paymentsTotal }}
                        </p>

                        <ul class="space-y-2">
                            <li
                                v-for="payment in history.data.value.payments"
                                :key="payment.reference"
                                class="rounded-lg border border-border/60"
                            >
                                <Collapsible>
                                    <CollapsibleTrigger as-child>
                                        <button
                                            type="button"
                                            class="group flex w-full items-start justify-between gap-3 p-3 text-left outline-none hover:bg-muted/40 focus-visible:ring-[3px] focus-visible:ring-ring focus-visible:ring-inset"
                                        >
                                            <span class="min-w-0 space-y-1">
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
                                                    class="block text-sm text-muted-foreground"
                                                >
                                                    {{
                                                        [
                                                            payment.brand,
                                                            payment.provider,
                                                        ]
                                                            .filter(Boolean)
                                                            .join(' · ') || '—'
                                                    }}
                                                </span>
                                                <span
                                                    class="block text-xs text-muted-foreground tabular-nums"
                                                >
                                                    Created
                                                    {{
                                                        formatDateTime(
                                                            payment.createdAt,
                                                            tz,
                                                        )
                                                    }}
                                                    <template
                                                        v-if="payment.paidAt"
                                                    >
                                                        · Paid
                                                        {{
                                                            formatDateTime(
                                                                payment.paidAt,
                                                                tz,
                                                            )
                                                        }}
                                                    </template>
                                                </span>
                                                <span
                                                    v-if="whyText(payment)"
                                                    class="block text-sm font-medium text-danger"
                                                >
                                                    Why: {{ whyText(payment) }}
                                                </span>
                                            </span>
                                            <span
                                                class="flex shrink-0 items-center gap-2"
                                            >
                                                <span class="text-right">
                                                    <span
                                                        class="block text-xs font-semibold tracking-wider text-muted-foreground uppercase"
                                                        >{{
                                                            payment.currency
                                                        }}</span
                                                    >
                                                    <span
                                                        class="block font-semibold tabular-nums"
                                                        >{{
                                                            formatMoney(
                                                                payment.amount,
                                                                payment.currency,
                                                            ).amount
                                                        }}</span
                                                    >
                                                </span>
                                                <ChevronDown
                                                    class="size-4 text-muted-foreground transition-transform group-data-[state=open]:rotate-180"
                                                    aria-hidden="true"
                                                />
                                            </span>
                                        </button>
                                    </CollapsibleTrigger>
                                    <CollapsibleContent>
                                        <div
                                            class="space-y-2 border-t border-border/60 p-3"
                                        >
                                            <p
                                                v-if="
                                                    payment.attempts.length ===
                                                    0
                                                "
                                                class="text-sm text-muted-foreground"
                                            >
                                                No attempts recorded.
                                            </p>
                                            <template v-else>
                                                <p
                                                    v-if="
                                                        payment.attemptsTotal >
                                                        payment.attempts.length
                                                    "
                                                    class="text-sm text-muted-foreground tabular-nums"
                                                >
                                                    Showing
                                                    {{
                                                        payment.attempts.length
                                                    }}
                                                    of
                                                    {{ payment.attemptsTotal }}
                                                </p>
                                                <ol
                                                    class="space-y-2 border-l border-border pl-4"
                                                >
                                                    <li
                                                        v-for="(
                                                            attempt, index
                                                        ) in payment.attempts"
                                                        :key="`${attempt.at}-${index}`"
                                                        class="space-y-0.5"
                                                    >
                                                        <p
                                                            class="flex flex-wrap items-center gap-2"
                                                        >
                                                            <Badge
                                                                :variant="
                                                                    attemptStatus(
                                                                        attempt.status,
                                                                    ).variant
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
                                                            {{ attempt.reason }}
                                                        </p>
                                                    </li>
                                                </ol>
                                            </template>
                                        </div>
                                    </CollapsibleContent>
                                </Collapsible>
                            </li>
                        </ul>
                    </section>
                </template>
            </div>
        </SheetContent>
    </Sheet>
</template>
