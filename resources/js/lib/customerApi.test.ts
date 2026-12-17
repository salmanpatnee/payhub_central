import { describe, expect, it, vi } from 'vite-plus/test';
import { callCustomerApi } from '@/lib/customerApi';
import type { CustomerApiDeps } from '@/lib/customerApi';

function reply(status: number, body: unknown): Response {
    return new Response(JSON.stringify(body), { status });
}

function deps(...replies: (Response | Error)[]): CustomerApiDeps & {
    calls: { url: string; init: RequestInit }[];
    waits: number[];
} {
    const calls: { url: string; init: RequestInit }[] = [];
    const waits: number[] = [];
    const queue = [...replies];

    return {
        calls,
        waits,
        xsrf: () => 'token-1',
        sleep: async (ms) => {
            waits.push(ms);
        },
        fetch: vi.fn((url: string, init?: RequestInit) => {
            calls.push({ url: url, init: init ?? {} });
            const next = queue.shift();

            if (next instanceof Error) {
                return Promise.reject(next);
            }

            return Promise.resolve(
                next ?? reply(503, { error: 'unavailable' }),
            );
        }) as unknown as typeof fetch,
    };
}

describe('callCustomerApi', () => {
    it('sends a GET with the xsrf header and returns the data', async () => {
        const d = deps(reply(200, { rows: [] }));
        const result = await callCustomerApi('/x', {}, d);

        expect(result).toEqual({ ok: true, data: { rows: [] } });
        expect(d.calls[0].init.method).toBe('GET');
        expect(d.calls[0].init.cache).toBe('no-store');
        expect(
            (d.calls[0].init.headers as Record<string, string>)['X-XSRF-TOKEN'],
        ).toBe('token-1');
    });

    it('sends a body as a POST, so an email is never in the URL', async () => {
        const d = deps(reply(200, {}));
        await callCustomerApi('/history', { body: { email: 'a@b.co' } }, d);

        expect(d.calls[0].url).toBe('/history');
        expect(d.calls[0].init.method).toBe('POST');
        expect(d.calls[0].init.body).toBe('{"email":"a@b.co"}');
    });

    it.each(['not_enabled', 'not_found', 'invalid', 'unavailable'])(
        'maps %s',
        async (code) => {
            const d = deps(reply(404, { error: code }));

            expect(await callCustomerApi('/x', {}, d)).toMatchObject({
                ok: false,
                error: code,
            });
        },
    );

    it('treats an unknown error, bad JSON and a network failure as unavailable', async () => {
        expect(
            await callCustomerApi(
                '/x',
                {},
                deps(reply(500, { error: 'weird' })),
            ),
        ).toEqual({ ok: false, error: 'unavailable', retryAfter: undefined });
        expect(
            await callCustomerApi(
                '/x',
                {},
                deps(new Response('<html>', { status: 502 })),
            ),
        ).toEqual({ ok: false, error: 'unavailable' });
        expect(
            await callCustomerApi('/x', {}, deps(new TypeError('offline'))),
        ).toEqual({ ok: false, error: 'unavailable' });
    });

    it('waits for Retry-After on a 429 and retries once', async () => {
        const d = deps(
            reply(429, { error: 'rate_limited', retryAfter: 7 }),
            reply(200, { rows: [1] }),
        );
        const onWait = vi.fn();
        const result = await callCustomerApi('/x', { onWait }, d);

        expect(result).toEqual({ ok: true, data: { rows: [1] } });
        expect(d.waits).toEqual([7000]);
        expect(onWait).toHaveBeenNthCalledWith(1, 7);
        expect(onWait).toHaveBeenLastCalledWith(0);
        expect(d.calls).toHaveLength(2);
    });

    it('gives up after a second 429 and never retries a third time', async () => {
        const limited = () =>
            reply(429, { error: 'rate_limited', retryAfter: 2 });
        const d = deps(limited(), limited(), reply(200, {}));
        const result = await callCustomerApi('/x', {}, d);

        expect(result).toMatchObject({ ok: false, error: 'rate_limited' });
        expect(d.calls).toHaveLength(2);
    });

    it('returns null when cancelled during the wait', async () => {
        const controller = new AbortController();
        const d = deps(reply(429, { error: 'rate_limited', retryAfter: 5 }));
        d.sleep = async () => controller.abort();

        expect(
            await callCustomerApi('/x', { signal: controller.signal }, d),
        ).toBeNull();
        expect(d.calls).toHaveLength(1);
    });
});
