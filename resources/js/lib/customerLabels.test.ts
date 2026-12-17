import { describe, expect, it } from 'vite-plus/test';
import {
    attemptStatus,
    paidCurrencies,
    pageNumbers,
    paymentStatus,
} from '@/lib/customerLabels';

describe('paidCurrencies', () => {
    it('lists only currencies above 0, sorted, and never adds them', () => {
        expect(paidCurrencies({ usd: 125000, gbp: 0, pkr: 500 })).toEqual([
            ['pkr', 500],
            ['usd', 125000],
        ]);
        expect(paidCurrencies({ usd: 0, gbp: 0, pkr: 0 })).toEqual([]);
    });
});

describe('status labels', () => {
    it('maps payment and attempt statuses to a word and a variant', () => {
        expect(paymentStatus('failed')).toEqual({
            label: 'Failed',
            variant: 'danger',
        });
        expect(paymentStatus('completed').variant).toBe('success');
        expect(attemptStatus('unclear')).toEqual({
            label: 'Unclear',
            variant: 'neutral',
        });
        expect(attemptStatus('succeeded').variant).toBe('success');
    });

    it('shows an unknown status as sent', () => {
        expect(paymentStatus('refunded')).toEqual({
            label: 'refunded',
            variant: 'neutral',
        });
    });
});

describe('pageNumbers', () => {
    it('shows every page when there are few', () => {
        expect(pageNumbers(1, 3)).toEqual([1, 2, 3]);
    });

    it('keeps first, last and the pages around the current one', () => {
        expect(pageNumbers(10, 20)).toEqual([
            1,
            null,
            8,
            9,
            10,
            11,
            12,
            null,
            20,
        ]);
        expect(pageNumbers(1, 20)).toEqual([1, 2, 3, null, 20]);
    });
});
