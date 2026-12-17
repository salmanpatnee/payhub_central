import { ref, shallowRef } from 'vue';
import type { CustomerApiError, CustomerApiResult } from '@/types';

type Run<T> = (
    signal: AbortSignal,
    onWait: (seconds: number) => void,
) => Promise<CustomerApiResult<T> | null>;

// After these the last good data is kept and marked stale.
const keepsData: CustomerApiError[] = ['unavailable', 'rate_limited'];

/**
 * Loads one thing from our customer endpoints and keeps its state: data,
 * loading, the error and whether the data is stale. A new load cancels the
 * one before it, and an old answer can never replace a newer one.
 * Nothing is stored anywhere but in these refs, so it goes when the page does.
 */
export function useCustomerRequest<T>(run: Run<T>) {
    const data = shallowRef<T | null>(null);
    const error = ref<CustomerApiError | null>(null);
    const loading = ref(false);
    const stale = ref(false);
    // Seconds left of a 429 wait, 0 when not waiting.
    const waiting = ref(0);

    let controller: AbortController | null = null;
    let current = 0;

    async function load(): Promise<void> {
        controller?.abort();
        controller = new AbortController();

        const mine = ++current;

        loading.value = true;
        waiting.value = 0;

        const result = await run(controller.signal, (seconds) => {
            if (mine === current) {
                waiting.value = seconds;
            }
        });

        if (result === null || mine !== current) {
            return;
        }

        loading.value = false;
        waiting.value = 0;

        if (result.ok) {
            data.value = result.data;
            error.value = null;
            stale.value = false;

            return;
        }

        error.value = result.error;

        if (keepsData.includes(result.error) && data.value !== null) {
            stale.value = true;

            return;
        }

        data.value = null;
        stale.value = false;
    }

    function reset(): void {
        controller?.abort();
        current++;
        data.value = null;
        error.value = null;
        loading.value = false;
        stale.value = false;
        waiting.value = 0;
    }

    return { data, error, loading, stale, waiting, load, reset };
}
