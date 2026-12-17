import { ref } from 'vue';
import { useCustomerRequest } from '@/composables/useCustomerRequest';
import { callCustomerApi } from '@/lib/customerApi';
import type { CustomerApiDeps } from '@/lib/customerApi';
import type { CustomerHistory } from '@/types';

/**
 * The history of one customer on one deployment. The email goes in the POST
 * body, never in a URL. Opening another customer clears the old one first, so
 * two people's data never show together.
 */
export function useCustomerHistory(url: string, deps?: CustomerApiDeps) {
    const email = ref<string | null>(null);

    const request = useCustomerRequest<CustomerHistory>((signal, onWait) =>
        callCustomerApi<CustomerHistory>(
            url,
            { body: { email: email.value }, signal, onWait },
            deps,
        ),
    );

    function open(value: string): void {
        request.reset();
        email.value = value;
        void request.load();
    }

    function close(): void {
        request.reset();
        email.value = null;
    }

    function retry(): void {
        if (email.value !== null) {
            void request.load();
        }
    }

    return { email, ...request, open, close, retry };
}
