import type { CustomerApiError, CustomerApiResult } from '@/types';

export type CustomerApiDeps = {
    fetch: typeof fetch;
    sleep: (ms: number, signal?: AbortSignal) => Promise<void>;
    // Reads the XSRF cookie value. Replaced in tests.
    xsrf: () => string | null;
};

const MAX_WAIT_SECONDS = 60;

const knownErrors: CustomerApiError[] = [
    'not_enabled',
    'not_found',
    'rate_limited',
    'unavailable',
    'invalid',
];

function sleep(ms: number, signal?: AbortSignal): Promise<void> {
    return new Promise((resolve) => {
        const timer = setTimeout(resolve, ms);

        signal?.addEventListener('abort', () => {
            clearTimeout(timer);
            resolve();
        });
    });
}

function xsrf(): string | null {
    const match = /(?:^|;\s*)XSRF-TOKEN=([^;]+)/.exec(document.cookie);

    return match ? decodeURIComponent(match[1]) : null;
}

const realDeps: CustomerApiDeps = { fetch: (...a) => fetch(...a), sleep, xsrf };

/**
 * One call to our own server, which calls PayHub. A 429 waits for the time the
 * server passed on (Retry-After) and tries once more, then gives up. Returns
 * null when the call was cancelled, so the caller can ignore it.
 * `onWait` gets the seconds being waited, so the screen can say so.
 */
export async function callCustomerApi<T>(
    url: string,
    options: {
        body?: unknown;
        signal?: AbortSignal;
        onWait?: (s: number) => void;
    },
    deps: CustomerApiDeps = realDeps,
): Promise<CustomerApiResult<T> | null> {
    const attempt = () => send<T>(url, options, deps);

    let result = await attempt();

    if (result === null || result.ok || result.error !== 'rate_limited') {
        return result;
    }

    const seconds = Math.min(
        Math.max(1, (result as { retryAfter?: number }).retryAfter ?? 30),
        MAX_WAIT_SECONDS,
    );

    options.onWait?.(seconds);
    await deps.sleep(seconds * 1000, options.signal);

    if (options.signal?.aborted) {
        return null;
    }

    options.onWait?.(0);
    result = await attempt();

    return result;
}

async function send<T>(
    url: string,
    options: { body?: unknown; signal?: AbortSignal },
    deps: CustomerApiDeps,
): Promise<(CustomerApiResult<T> & { retryAfter?: number }) | null> {
    const headers: Record<string, string> = {
        Accept: 'application/json',
        'X-Requested-With': 'XMLHttpRequest',
    };
    const token = deps.xsrf();

    if (token) {
        headers['X-XSRF-TOKEN'] = token;
    }

    if (options.body !== undefined) {
        headers['Content-Type'] = 'application/json';
    }

    try {
        const response = await deps.fetch(url, {
            method: options.body === undefined ? 'GET' : 'POST',
            headers,
            body:
                options.body === undefined
                    ? undefined
                    : JSON.stringify(options.body),
            signal: options.signal,
            cache: 'no-store',
            credentials: 'same-origin',
        });
        const json = (await response.json()) as Record<string, unknown>;

        if (response.ok) {
            return { ok: true, data: json as T };
        }

        const error = knownErrors.find((code) => code === json.error);

        return {
            ok: false,
            error: error ?? 'unavailable',
            retryAfter:
                typeof json.retryAfter === 'number'
                    ? json.retryAfter
                    : undefined,
        };
    } catch {
        // Cancelled, offline or a reply that is not JSON.
        return options.signal?.aborted
            ? null
            : { ok: false, error: 'unavailable' };
    }
}
