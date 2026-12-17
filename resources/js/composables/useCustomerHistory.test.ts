import { describe, expect, it, vi } from 'vite-plus/test';
import { useCustomerHistory } from '@/composables/useCustomerHistory';
import type { CustomerApiDeps } from '@/lib/customerApi';
import type { CustomerHistory } from '@/types';

function history(email: string): CustomerHistory {
    return {
        timezone: 'Asia/Karachi',
        customer: {
            email,
            name: 'Ann Smith',
            paymentsCount: 2,
            paid: { usd: 125000, gbp: 0, pkr: 0 },
            firstPaidAt: '2026-10-20T08:00:00+05:00',
            lastPaidAt: '2026-10-26T13:20:00+05:00',
        },
        paymentsTotal: 230,
        payments: [
            {
                reference: '#001234',
                brand: 'Acme',
                provider: 'stripe',
                amount: 125000,
                currency: 'usd',
                status: 'failed',
                expired: true,
                createdAt: '2026-10-26T13:00:00+05:00',
                paidAt: null,
                attemptsTotal: 212,
                attempts: [
                    {
                        at: '2026-10-26T13:20:00+05:00',
                        status: 'failed',
                        reason: 'Card declined',
                    },
                ],
            },
        ],
    };
}

function setup(...replies: { status: number; body: unknown }[]) {
    const calls: { url: string; body: string }[] = [];
    const queue = [...replies];
    const deps: CustomerApiDeps = {
        xsrf: () => null,
        sleep: async () => {},
        fetch: vi.fn((url: string, init?: RequestInit) => {
            calls.push({ url: url, body: init?.body as string });
            const next = queue.shift() ?? {
                status: 200,
                body: history('a@b.co'),
            };

            return Promise.resolve(
                new Response(JSON.stringify(next.body), {
                    status: next.status,
                }),
            );
        }) as unknown as typeof fetch,
    };

    return { deps, calls };
}

const tick = () => new Promise((resolve) => setTimeout(resolve, 0));

describe('useCustomerHistory', () => {
    it('posts the email in the body and keeps the cut totals', async () => {
        const { deps, calls } = setup({
            status: 200,
            body: history('ann@example.com'),
        });
        const state = useCustomerHistory('/d/customers/history', deps);

        state.open('ann@example.com');
        await tick();

        expect(calls[0].url).toBe('/d/customers/history');
        expect(calls[0].body).toBe('{"email":"ann@example.com"}');
        expect(state.data.value?.paymentsTotal).toBe(230);
        expect(state.data.value?.payments[0].attemptsTotal).toBe(212);
        expect(state.data.value?.payments[0].expired).toBe(true);
    });

    it('clears the old customer when another one is opened', async () => {
        const { deps } = setup(
            { status: 200, body: history('one@example.com') },
            { status: 404, body: { error: 'not_found' } },
        );
        const state = useCustomerHistory('/h', deps);

        state.open('one@example.com');
        await tick();
        state.open('two@example.com');

        expect(state.data.value).toBeNull();
        await tick();
        expect(state.error.value).toBe('not_found');
        expect(state.data.value).toBeNull();
    });

    it.each([
        [404, { error: 'not_enabled' }, 'not_enabled'],
        [404, { error: 'not_found' }, 'not_found'],
        [422, { error: 'invalid' }, 'invalid'],
    ])('shows error %s %j', async (status, body, code) => {
        const { deps } = setup({ status, body });
        const state = useCustomerHistory('/h', deps);

        state.open('a@b.co');
        await tick();

        expect(state.error.value).toBe(code);
    });

    it('keeps the data and marks it stale when PayHub stops answering', async () => {
        const { deps } = setup(
            { status: 200, body: history('a@b.co') },
            { status: 503, body: { error: 'unavailable' } },
        );
        const state = useCustomerHistory('/h', deps);

        state.open('a@b.co');
        await tick();
        state.retry();
        await tick();

        expect(state.data.value?.customer.email).toBe('a@b.co');
        expect(state.stale.value).toBe(true);
    });

    it('forgets everything on close', async () => {
        const { deps } = setup();
        const state = useCustomerHistory('/h', deps);

        state.open('a@b.co');
        await tick();
        state.close();

        expect(state.data.value).toBeNull();
        expect(state.email.value).toBeNull();
    });
});
