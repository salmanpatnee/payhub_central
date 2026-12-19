// Mirrors the JSON built by App\Actions\Customers\CustomerReplyMapper.

// Whole cents by lowercase currency code. A currency can be 0.
export type PaidByCurrency = Record<string, number>;

export type CustomerWindow =
    | 'today'
    | 'this_month'
    | 'last_30_days'
    | 'all_time'
    // A picked day range (from and to are sent instead of a window name).
    | 'custom';

export type CustomerType = 'all' | 'new' | 'existing';

export type CustomerRow = {
    email: string;
    // Null when PayHub has no name for the customer.
    name: string | null;
    isNew: boolean;
    paymentsCount: number;
    paid: PaidByCurrency;
    lastPaidAt: string | null;
};

export type CustomerList = {
    // The deployment's timezone. Times are shown in it.
    timezone: string | null;
    window: { name: string; from: string | null; to: string | null };
    rows: CustomerRow[];
    meta: { page: number; perPage: number; total: number; lastPage: number };
};

export type CustomerAttempt = {
    at: string;
    // succeeded, failed, pending, unclear or cancelled. Unknown text is shown as sent.
    status: string;
    // A short fixed label from PayHub, shown as sent.
    reason: string;
};

export type CustomerPayment = {
    reference: string;
    brand: string | null;
    provider: string | null;
    // Whole cents.
    amount: number;
    currency: string;
    // completed, pending, failed or cancelled. Unknown text is shown as sent.
    status: string;
    expired: boolean;
    createdAt: string | null;
    paidAt: string | null;
    attemptsTotal: number;
    // Newest first, at most 50.
    attempts: CustomerAttempt[];
};

export type CustomerHistory = {
    timezone: string | null;
    customer: {
        email: string;
        name: string | null;
        paymentsCount: number;
        paid: PaidByCurrency;
        firstPaidAt: string | null;
        lastPaidAt: string | null;
    };
    paymentsTotal: number;
    // Newest first, at most 100.
    payments: CustomerPayment[];
};

export type CustomerApiError =
    | 'not_enabled'
    | 'not_found'
    | 'rate_limited'
    | 'unavailable'
    | 'invalid';

export type CustomerApiResult<T> =
    | { ok: true; data: T }
    | { ok: false; error: CustomerApiError };
