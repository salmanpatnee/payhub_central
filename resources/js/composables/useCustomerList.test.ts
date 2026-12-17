import {
    afterEach,
    beforeEach,
    describe,
    expect,
    it,
    vi,
} from 'vite-plus/test';
import {
    SEARCH_DELAY_MS,
    useCustomerList,
} from '@/composables/useCustomerList';
import type { CustomerApiDeps } from '@/lib/customerApi';
import type { CustomerList } from '@/types';

function list(page = 1, lastPage = 3, rows = 1): CustomerList {
    return {
        timezone: 'Asia/Karachi',
        window: { name: 'today', from: null, to: null },
        rows: Array.from({ length: rows }, (_, i) => ({
            email: `c${i}@example.com`,
            name: null,
            isNew: true,
            paymentsCount: 1,
            paid: { usd: 100, gbp: 0, pkr: 0 },
            lastPaidAt: null,
        })),
        meta: { page, perPage: 25, total: 60, lastPage },
    };
}

function setup(...replies: { status: number; body: unknown }[]): {
    deps: CustomerApiDeps;
    urls: string[];
} {
    const urls: string[] = [];
    const queue = [...replies];

    return {
        urls,
        deps: {
            xsrf: () => null,
            sleep: async () => {},
            fetch: vi.fn((url: string) => {
                urls.push(url);
                const next = queue.shift() ?? { status: 200, body: list() };

                return Promise.resolve(
                    new Response(JSON.stringify(next.body), {
                        status: next.status,
                    }),
                );
            }) as unknown as typeof fetch,
        },
    };
}

const flush = () => vi.advanceTimersByTimeAsync(0);

describe('useCustomerList', () => {
    beforeEach(() => vi.useFakeTimers());
    afterEach(() => vi.useRealTimers());

    it('asks for nothing until it is opened', async () => {
        const { deps, urls } = setup();
        const state = useCustomerList('/d/customers', deps);

        state.setWindow('all_time');
        await flush();

        expect(urls).toHaveLength(0);
    });

    it('loads once on open with the default window, type and page', async () => {
        const { deps, urls } = setup();
        const state = useCustomerList('/d/customers', deps);

        state.open();
        state.open();
        await flush();

        expect(urls).toHaveLength(1);
        expect(urls[0]).toBe(
            '/d/customers?window=today&type=all&page=1&per_page=25',
        );
        expect(state.data.value?.rows).toHaveLength(1);
    });

    it('debounces the search by 400 ms and goes back to page 1', async () => {
        const { deps, urls } = setup();
        const state = useCustomerList('/d/customers', deps);

        state.open();
        await flush();
        state.setPage(3);
        await flush();
        urls.length = 0;

        state.setSearch('a');
        state.setSearch('an');
        state.setSearch(' ann ');
        await vi.advanceTimersByTimeAsync(SEARCH_DELAY_MS - 1);
        expect(urls).toHaveLength(0);

        await vi.advanceTimersByTimeAsync(1);
        expect(urls).toHaveLength(1);
        expect(urls[0]).toContain('search=ann');
        expect(urls[0]).toContain('page=1');
    });

    it('resets to page 1 when the window or the type changes', async () => {
        const { deps, urls } = setup();
        const state = useCustomerList('/d/customers', deps);

        state.open();
        await flush();
        state.setPage(2);
        await flush();
        state.setWindow('this_month');
        await flush();
        state.setPage(2);
        await flush();
        state.setType('new');
        await flush();

        expect(urls.at(-2)).toContain('window=this_month&type=all&page=2');
        expect(urls.at(-1)).toContain('window=this_month&type=new&page=1');
    });

    it('opens from a chip with its window and type', async () => {
        const { deps, urls } = setup();
        const state = useCustomerList('/d/customers', deps);

        state.apply('last_30_days', 'existing');
        await flush();

        expect(urls).toEqual([
            '/d/customers?window=last_30_days&type=existing&page=1&per_page=25',
        ]);
    });

    it('keeps the last good data and marks it stale on a 503', async () => {
        const { deps } = setup(
            { status: 200, body: list() },
            { status: 503, body: { error: 'unavailable' } },
        );
        const state = useCustomerList('/d/customers', deps);

        state.open();
        await flush();
        state.setPage(2);
        await flush();

        expect(state.data.value?.rows).toHaveLength(1);
        expect(state.stale.value).toBe(true);
        expect(state.error.value).toBe('unavailable');

        state.retry();
        await flush();
        expect(state.stale.value).toBe(false);
        expect(state.error.value).toBeNull();
    });

    it('shows the not enabled state with no data', async () => {
        const { deps } = setup({ status: 404, body: { error: 'not_enabled' } });
        const state = useCustomerList('/d/customers', deps);

        state.open();
        await flush();

        expect(state.error.value).toBe('not_enabled');
        expect(state.data.value).toBeNull();
        expect(state.stale.value).toBe(false);
    });

    it('waits the Retry-After time once on a 429, then shows the data', async () => {
        const { deps, urls } = setup(
            { status: 429, body: { error: 'rate_limited', retryAfter: 3 } },
            { status: 200, body: list() },
        );
        const state = useCustomerList('/d/customers', deps);

        state.open();
        await flush();

        expect(urls).toHaveLength(2);
        expect(state.data.value).not.toBeNull();
        expect(state.waiting.value).toBe(0);
    });

    it('lets a newer answer win over an older, slower one', async () => {
        const answers: ((r: Response) => void)[] = [];
        const urls: string[] = [];
        const deps: CustomerApiDeps = {
            xsrf: () => null,
            sleep: async () => {},
            fetch: vi.fn((url: string) => {
                urls.push(url);

                return new Promise<Response>((resolve) =>
                    answers.push(resolve),
                );
            }) as unknown as typeof fetch,
        };
        const state = useCustomerList('/d/customers', deps);

        state.open();
        state.setType('new');
        answers[1](new Response(JSON.stringify(list(1, 1, 2))));
        await flush();
        answers[0](new Response(JSON.stringify(list(1, 9, 1))));
        await flush();

        expect(state.data.value?.rows).toHaveLength(2);
    });
});
