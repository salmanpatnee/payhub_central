import type { BadgeVariants } from '@/components/ui/badge';
import type { CustomerType, CustomerWindow, PaidByCurrency } from '@/types';

type Variant = NonNullable<BadgeVariants['variant']>;

export const windowOptions: { key: CustomerWindow; label: string }[] = [
    { key: 'today', label: 'Today' },
    { key: 'this_month', label: 'This month' },
    { key: 'last_30_days', label: 'Last 30 days' },
    { key: 'all_time', label: 'All time' },
];

export const typeOptions: { key: CustomerType; label: string }[] = [
    { key: 'all', label: 'All' },
    { key: 'new', label: 'New' },
    { key: 'existing', label: 'Existing' },
];

const paymentLabels: Record<string, { label: string; variant: Variant }> = {
    completed: { label: 'Completed', variant: 'success' },
    pending: { label: 'Pending', variant: 'warning' },
    failed: { label: 'Failed', variant: 'danger' },
    cancelled: { label: 'Cancelled', variant: 'neutral' },
};

const attemptLabels: Record<string, { label: string; variant: Variant }> = {
    succeeded: { label: 'Succeeded', variant: 'success' },
    failed: { label: 'Failed', variant: 'danger' },
    pending: { label: 'Pending', variant: 'warning' },
    unclear: { label: 'Unclear', variant: 'neutral' },
    cancelled: { label: 'Cancelled', variant: 'neutral' },
};

// An unknown status from PayHub is shown as it came, in the neutral style.
export function paymentStatus(status: string): {
    label: string;
    variant: Variant;
} {
    return paymentLabels[status] ?? { label: status, variant: 'neutral' };
}

export function attemptStatus(status: string): {
    label: string;
    variant: Variant;
} {
    return attemptLabels[status] ?? { label: status, variant: 'neutral' };
}

/**
 * The currencies with money above 0, sorted by code. Currencies are never
 * added together.
 */
export function paidCurrencies(paid: PaidByCurrency): [string, number][] {
    return Object.entries(paid)
        .filter(([, cents]) => cents > 0)
        .sort(([a], [b]) => a.localeCompare(b));
}

/**
 * Page buttons: first, last and two either side of the current page, with
 * `null` standing for a gap.
 */
export function pageNumbers(current: number, last: number): (number | null)[] {
    const pages = new Set(
        [
            1,
            last,
            current - 2,
            current - 1,
            current,
            current + 1,
            current + 2,
        ].filter((page) => page >= 1 && page <= last),
    );
    const sorted = [...pages].sort((a, b) => a - b);
    const out: (number | null)[] = [];

    sorted.forEach((page, index) => {
        if (index > 0 && page - sorted[index - 1] > 1) {
            out.push(null);
        }

        out.push(page);
    });

    return out;
}
