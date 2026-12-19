<script setup lang="ts">
import { ChevronDown, Search } from '@lucide/vue';
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import CustomerHistorySheet from '@/components/customers/CustomerHistorySheet.vue';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
    Collapsible,
    CollapsibleContent,
    CollapsibleTrigger,
} from '@/components/ui/collapsible';
import { Input } from '@/components/ui/input';
import { Skeleton } from '@/components/ui/skeleton';
import {
    Table,
    TableBody,
    TableCaption,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import { useCustomerList } from '@/composables/useCustomerList';
import {
    pageNumbers,
    paidCurrencies,
    typeOptions,
    windowOptions,
} from '@/lib/customerLabels';
import { formatMoney } from '@/lib/formatMoney';
import { formatDateTime } from '@/lib/formatRelative';
import { formatDayRange } from '@/lib/formatWindowRange';
import type { CustomerType, CustomerWindow, DateRange } from '@/types';

const props = defineProps<{
    // Path of the list. History is this path plus /history.
    url: string;
    // The page's picked day range. It adds a Custom window to the buttons.
    range: DateRange | null;
}>();

const list = useCustomerList(props.url, undefined, () => props.range);

const windows = computed(() =>
    props.range
        ? [
              ...windowOptions,
              {
                  key: 'custom' as const,
                  label:
                      formatDayRange(props.range.from, props.range.to) ??
                      'Custom',
              },
          ]
        : windowOptions,
);

// A picked range selects Custom, and clearing it goes back to Today.
watch(
    () => props.range,
    (range) => {
        if (range) {
            list.setWindow('custom');
        } else if (list.window.value === 'custom') {
            list.setWindow('today');
        }
    },
);
// Open by default, so the list loads when the page opens.
const isOpen = ref(true);
const selected = ref<string | null>(null);

const meta = computed(() => list.data.value?.meta ?? null);
const timezone = computed(() => list.data.value?.timezone ?? null);
const pages = computed(() =>
    meta.value ? pageNumbers(meta.value.page, meta.value.lastPage) : [],
);
const firstLoad = computed(() => list.loading.value && !list.data.value);

function onToggle(open: boolean): void {
    isOpen.value = open;

    if (open) {
        list.open();
    }
}

// Called by the Deployment page when someone clicks the new or existing number.
function show(window: CustomerWindow, type: CustomerType): void {
    isOpen.value = true;
    list.apply(window, type);
}

defineExpose({ show });

onMounted(() => list.open());

onBeforeUnmount(() => list.dispose());

const eyebrow =
    'text-[11px] font-semibold tracking-widest text-muted-foreground uppercase';
const pill =
    'rounded-lg px-3 py-1.5 text-sm font-semibold whitespace-nowrap text-muted-foreground transition-colors hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring focus-visible:outline-none aria-pressed:bg-linear-to-br aria-pressed:from-brand-from aria-pressed:to-brand-to aria-pressed:text-white aria-pressed:shadow-sm';
const group =
    'inline-flex max-w-full gap-0.5 overflow-x-auto rounded-xl border border-border bg-card p-1 shadow-sm';
const box =
    'rounded-xl border border-dashed border-border p-6 text-sm text-muted-foreground';
const staleBar =
    'flex flex-wrap items-center gap-3 rounded-lg bg-warning-soft px-3 py-2 text-sm text-warning ring-1 ring-warning-border ring-inset';
</script>

<template>
    <Collapsible
        as="section"
        :open="isOpen"
        class="overflow-hidden rounded-xl border border-border/70 bg-card shadow-sm"
        aria-labelledby="customers-title"
        @update:open="onToggle"
    >
        <h2 id="customers-title" class="m-0">
            <CollapsibleTrigger as-child>
                <button
                    type="button"
                    class="group flex w-full items-center justify-between gap-4 px-4 py-3 text-left outline-none hover:bg-muted/40 focus-visible:ring-[3px] focus-visible:ring-ring focus-visible:ring-inset"
                >
                    <span class="space-y-0.5">
                        <span :class="[eyebrow, 'block']">Customers</span>
                        <span
                            v-if="!isOpen"
                            class="block text-sm font-normal text-muted-foreground"
                        >
                            Open to see who paid, and each customer's history.
                        </span>
                    </span>
                    <ChevronDown
                        class="size-4 shrink-0 text-muted-foreground transition-transform group-data-[state=open]:rotate-180"
                        aria-hidden="true"
                    />
                </button>
            </CollapsibleTrigger>
        </h2>

        <CollapsibleContent>
            <div class="space-y-4 border-t border-border/60 p-4">
                <div class="flex flex-wrap items-center gap-3">
                    <div role="group" aria-label="Window" :class="group">
                        <button
                            v-for="option in windows"
                            :key="option.key"
                            type="button"
                            :aria-pressed="list.window.value === option.key"
                            :class="pill"
                            @click="list.setWindow(option.key)"
                        >
                            {{ option.label }}
                        </button>
                    </div>
                    <div role="group" aria-label="Customer type" :class="group">
                        <button
                            v-for="option in typeOptions"
                            :key="option.key"
                            type="button"
                            :aria-pressed="list.type.value === option.key"
                            :class="pill"
                            @click="list.setType(option.key)"
                        >
                            {{ option.label }}
                        </button>
                    </div>
                    <div class="relative min-w-52 flex-1 sm:max-w-xs">
                        <Search
                            class="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
                            aria-hidden="true"
                        />
                        <Input
                            :model-value="list.search.value"
                            type="search"
                            maxlength="100"
                            placeholder="Search email or name"
                            aria-label="Search customers by email or name"
                            class="pl-9"
                            @update:model-value="list.setSearch(String($event))"
                        />
                    </div>
                </div>

                <p v-if="list.stale.value" role="status" :class="staleBar">
                    <span>
                        {{
                            list.error.value === 'rate_limited'
                                ? 'PayHub asked us to slow down.'
                                : 'PayHub is not answering.'
                        }}
                        Showing older data.
                    </span>
                    <Button size="sm" variant="outline" @click="list.retry()">
                        Try again
                    </Button>
                </p>

                <p
                    v-if="list.waiting.value > 0"
                    role="status"
                    class="text-sm text-muted-foreground"
                >
                    Too many requests. Trying again in
                    {{ list.waiting.value }}
                    {{ list.waiting.value === 1 ? 'second' : 'seconds' }}.
                </p>

                <div v-if="firstLoad" class="space-y-2" aria-busy="true">
                    <span class="sr-only">Loading customers</span>
                    <Skeleton v-for="n in 6" :key="n" class="h-10 w-full" />
                </div>

                <p v-else-if="list.error.value === 'not_enabled'" :class="box">
                    Customer details are not enabled on this deployment
                </p>

                <div v-else-if="!list.data.value" :class="[box, 'space-y-3']">
                    <p>
                        {{
                            list.error.value === 'invalid'
                                ? 'PayHub did not accept that search. Change it and try again.'
                                : list.error.value
                                  ? 'Customers could not be loaded. PayHub is not answering.'
                                  : 'Loading customers'
                        }}
                    </p>
                    <Button
                        v-if="
                            list.error.value && list.error.value !== 'invalid'
                        "
                        size="sm"
                        variant="outline"
                        @click="list.retry()"
                    >
                        Try again
                    </Button>
                </div>

                <p v-else-if="list.data.value.rows.length === 0" :class="box">
                    No customers in this window
                </p>

                <div
                    v-else
                    :class="[
                        'space-y-3 transition-opacity',
                        list.loading.value && 'opacity-60',
                    ]"
                    :aria-busy="list.loading.value"
                >
                    <p class="text-sm text-muted-foreground tabular-nums">
                        <span class="font-semibold text-foreground">{{
                            meta?.total
                        }}</span>
                        {{ meta?.total === 1 ? 'customer' : 'customers' }}
                    </p>
                    <div
                        class="overflow-x-auto rounded-lg border border-border/60"
                    >
                        <Table>
                            <TableCaption class="sr-only">
                                Customers who paid in the chosen window. Paid
                                payments counts completed payments paid inside
                                that window. Times are in
                                {{ timezone ?? 'UTC' }}.
                            </TableCaption>
                            <TableHeader class="bg-muted/40">
                                <TableRow class="hover:bg-transparent">
                                    <TableHead scope="col" class="px-4"
                                        >Email</TableHead
                                    >
                                    <TableHead scope="col" class="px-4"
                                        >Name</TableHead
                                    >
                                    <TableHead scope="col" class="px-4"
                                        >Type</TableHead
                                    >
                                    <TableHead
                                        scope="col"
                                        class="px-4 text-right"
                                        >Paid payments</TableHead
                                    >
                                    <TableHead scope="col" class="px-4"
                                        >Paid</TableHead
                                    >
                                    <TableHead scope="col" class="px-4">
                                        Last paid ({{ timezone ?? 'UTC' }})
                                    </TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                <TableRow
                                    v-for="row in list.data.value.rows"
                                    :key="row.email"
                                    class="cursor-pointer"
                                    @click="selected = row.email"
                                >
                                    <TableCell
                                        class="px-4 py-3 text-sm font-medium"
                                    >
                                        <button
                                            type="button"
                                            class="rounded-sm text-left underline-offset-4 outline-none hover:underline focus-visible:ring-[3px] focus-visible:ring-ring"
                                            :aria-label="`Open history of ${row.email}`"
                                            @click.stop="selected = row.email"
                                        >
                                            {{ row.email }}
                                        </button>
                                    </TableCell>
                                    <TableCell class="px-4 py-3 text-sm">
                                        {{ row.name ?? '—' }}
                                    </TableCell>
                                    <TableCell class="px-4 py-3">
                                        <Badge
                                            :variant="
                                                row.isNew
                                                    ? 'default'
                                                    : 'secondary'
                                            "
                                        >
                                            {{ row.isNew ? 'New' : 'Existing' }}
                                        </Badge>
                                    </TableCell>
                                    <TableCell
                                        class="px-4 py-3 text-right text-sm tabular-nums"
                                    >
                                        {{ row.paymentsCount }}
                                    </TableCell>
                                    <TableCell
                                        class="px-4 py-3 text-sm tabular-nums"
                                    >
                                        <span
                                            v-if="
                                                paidCurrencies(row.paid)
                                                    .length === 0
                                            "
                                            class="text-muted-foreground"
                                            >—</span
                                        >
                                        <span
                                            v-for="[
                                                code,
                                                cents,
                                            ] in paidCurrencies(row.paid)"
                                            :key="code"
                                            class="block"
                                        >
                                            <span
                                                class="mr-1 text-[10px] font-semibold tracking-wider text-muted-foreground uppercase"
                                                >{{ code }}</span
                                            >{{
                                                formatMoney(cents, code).amount
                                            }}
                                        </span>
                                    </TableCell>
                                    <TableCell
                                        class="px-4 py-3 text-sm whitespace-normal tabular-nums"
                                    >
                                        {{
                                            formatDateTime(
                                                row.lastPaidAt,
                                                timezone,
                                            )
                                        }}
                                    </TableCell>
                                </TableRow>
                            </TableBody>
                        </Table>
                    </div>

                    <nav
                        v-if="meta && meta.lastPage > 1"
                        aria-label="Customer pages"
                        class="flex flex-wrap items-center justify-between gap-2"
                    >
                        <p class="text-sm text-muted-foreground tabular-nums">
                            Page {{ meta.page }} of {{ meta.lastPage }}
                        </p>
                        <div class="flex flex-wrap items-center gap-1">
                            <Button
                                size="sm"
                                variant="outline"
                                :disabled="meta.page <= 1 || list.loading.value"
                                @click="list.setPage(meta.page - 1)"
                            >
                                Previous
                            </Button>
                            <template
                                v-for="(p, i) in pages"
                                :key="`${p}-${i}`"
                            >
                                <span
                                    v-if="p === null"
                                    class="px-1 text-muted-foreground"
                                    aria-hidden="true"
                                    >…</span
                                >
                                <Button
                                    v-else
                                    size="sm"
                                    :variant="
                                        p === meta.page ? 'default' : 'outline'
                                    "
                                    :aria-current="
                                        p === meta.page ? 'page' : undefined
                                    "
                                    :disabled="list.loading.value"
                                    @click="list.setPage(p)"
                                >
                                    {{ p }}
                                </Button>
                            </template>
                            <Button
                                size="sm"
                                variant="outline"
                                :disabled="
                                    meta.page >= meta.lastPage ||
                                    list.loading.value
                                "
                                @click="list.setPage(meta.page + 1)"
                            >
                                Next
                            </Button>
                        </div>
                    </nav>
                </div>
            </div>
        </CollapsibleContent>

        <CustomerHistorySheet
            :url="`${url}/history`"
            :email="selected"
            :timezone="timezone"
            @close="selected = null"
        />
    </Collapsible>
</template>
