import { ref } from 'vue';
import { useCustomerRequest } from '@/composables/useCustomerRequest';
import { callCustomerApi } from '@/lib/customerApi';
import type { CustomerApiDeps } from '@/lib/customerApi';
import type { CustomerList, CustomerType, CustomerWindow } from '@/types';

export const SEARCH_DELAY_MS = 400;
const PER_PAGE = 25;

/**
 * State of the Customers card: window, type, search and page. Nothing is
 * requested until `open()`. A change of window, type or search goes back to
 * page 1, and the search waits 400 ms after the last key.
 */
export function useCustomerList(url: string, deps?: CustomerApiDeps) {
    const window = ref<CustomerWindow>('today');
    const type = ref<CustomerType>('all');
    const search = ref('');
    const page = ref(1);
    const opened = ref(false);

    const request = useCustomerRequest<CustomerList>((signal, onWait) => {
        const query = new URLSearchParams({
            window: window.value,
            type: type.value,
            page: String(page.value),
            per_page: String(PER_PAGE),
        });
        const term = search.value.trim();

        if (term !== '') {
            query.set('search', term.slice(0, 100));
        }

        return callCustomerApi<CustomerList>(
            `${url}?${query.toString()}`,
            { signal, onWait },
            deps,
        );
    });

    let timer: ReturnType<typeof setTimeout> | undefined;

    function fetchNow(): void {
        if (opened.value) {
            void request.load();
        }
    }

    function open(): void {
        if (opened.value) {
            return;
        }

        opened.value = true;
        fetchNow();
    }

    // Opens the card with a window and type already chosen (from the new / existing chips).
    function apply(nextWindow: CustomerWindow, nextType: CustomerType): void {
        window.value = nextWindow;
        type.value = nextType;
        page.value = 1;

        if (opened.value) {
            fetchNow();
        } else {
            open();
        }
    }

    function setWindow(value: CustomerWindow): void {
        window.value = value;
        page.value = 1;
        fetchNow();
    }

    function setType(value: CustomerType): void {
        type.value = value;
        page.value = 1;
        fetchNow();
    }

    function setSearch(value: string): void {
        search.value = value;
        clearTimeout(timer);
        timer = setTimeout(() => {
            page.value = 1;
            fetchNow();
        }, SEARCH_DELAY_MS);
    }

    function setPage(value: number): void {
        page.value = value;
        fetchNow();
    }

    function dispose(): void {
        clearTimeout(timer);
        request.reset();
    }

    return {
        window,
        type,
        search,
        page,
        opened,
        ...request,
        open,
        apply,
        setWindow,
        setType,
        setSearch,
        setPage,
        retry: fetchNow,
        dispose,
    };
}
