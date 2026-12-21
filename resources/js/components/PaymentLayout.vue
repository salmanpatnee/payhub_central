<script setup lang="ts">
import { LockIcon } from '@lucide/vue';
import { formatMoney } from '@/lib/formatMoney';

// A copy of PayHub's client payment page shell, trimmed to what the preview needs (the Stripe look only).
// It shows how a client sees the brand, so its slate and white colours match PayHub, not Central's tokens.
defineProps<{
    brand: {
        name: string;
        logoUrl: string | null;
        primaryColor: string;
        secondaryColor: string;
    };
    payment: {
        referenceCode: string;
        amount: number;
        currency: string;
        service: string;
        package: string;
    };
}>();
</script>

<template>
    <div
        :style="`--brand-primary: ${brand.primaryColor}; --brand-secondary: ${brand.secondaryColor}`"
        class="flex min-h-svh flex-col lg:flex-row"
    >
        <aside
            class="brand-sidebar relative flex shrink-0 flex-col overflow-hidden text-white lg:sticky lg:top-0 lg:h-svh lg:w-96"
        >
            <div
                class="relative z-10 flex min-h-full flex-1 flex-col p-8 lg:p-10"
            >
                <div class="mb-8 lg:mb-10">
                    <img
                        v-if="brand.logoUrl"
                        :src="brand.logoUrl"
                        :alt="brand.name"
                        class="w-auto max-w-[180px] object-contain"
                    />
                    <span
                        v-else
                        class="text-2xl leading-none font-bold tracking-tight"
                        >{{ brand.name }}</span
                    >
                </div>

                <div class="summary-card flex flex-1 flex-col gap-5">
                    <div>
                        <span class="status-pill">
                            <span class="status-dot"></span>
                            Pending
                        </span>
                    </div>
                    <div>
                        <p class="field-label">Order Code</p>
                        <p class="field-value ref-code mt-1">
                            {{ payment.referenceCode }}
                        </p>
                    </div>
                    <div>
                        <p class="field-label">Service</p>
                        <p class="field-value mt-1">{{ payment.service }}</p>
                    </div>
                    <div>
                        <p class="field-label">Package</p>
                        <p class="field-value mt-1">{{ payment.package }}</p>
                    </div>
                    <div class="flex-1"></div>
                    <div class="border-t border-white/10 pt-5">
                        <p class="field-label mb-2">Total due</p>
                        <p class="amount-hero">
                            {{
                                formatMoney(payment.amount, payment.currency)
                                    .code
                            }}
                            {{
                                formatMoney(payment.amount, payment.currency)
                                    .amount
                            }}
                        </p>
                    </div>
                </div>

                <footer
                    class="mt-auto space-y-2.5 border-t border-white/10 pt-7"
                >
                    <div class="trust-row">
                        <LockIcon class="size-3.5 shrink-0" />
                        <span>256-bit SSL encrypted</span>
                    </div>
                    <p class="safe-copy">
                        Your card details are never stored on our servers
                    </p>
                </footer>
            </div>
        </aside>

        <main
            class="form-panel flex flex-1 flex-col items-center justify-center px-6 py-14 lg:px-14"
        >
            <div class="w-full max-w-lg">
                <slot />
            </div>
        </main>
    </div>
</template>

<style scoped>
.brand-sidebar {
    background:
        radial-gradient(
            ellipse 80% 55% at 5% 5%,
            rgba(255, 255, 255, 0.14) 0%,
            transparent 100%
        ),
        radial-gradient(
            ellipse 65% 50% at 95% 95%,
            rgba(0, 0, 0, 0.28) 0%,
            transparent 100%
        ),
        var(--brand-primary);
}

.brand-sidebar::before {
    content: '';
    position: absolute;
    inset: 0;
    background-image: radial-gradient(
        circle,
        rgba(255, 255, 255, 0.065) 1px,
        transparent 1px
    );
    background-size: 22px 22px;
    pointer-events: none;
    z-index: 0;
}

.form-panel {
    background: #f8fafc;
}

.summary-card {
    background: rgba(0, 0, 0, 0.18);
    border: 1px solid rgba(255, 255, 255, 0.1);
    border-radius: 16px;
    padding: 1.375rem 1.5rem;
}

.status-pill {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font-size: 10.5px;
    font-weight: 700;
    letter-spacing: 0.055em;
    text-transform: uppercase;
    padding: 3px 10px 3px 8px;
    border-radius: 999px;
    background: rgba(251, 191, 36, 0.15);
    color: #fde68a;
    border: 1px solid rgba(251, 191, 36, 0.3);
}

.status-dot {
    width: 5px;
    height: 5px;
    border-radius: 50%;
    background: #fbbf24;
}

.field-label {
    font-size: 10px;
    font-weight: 700;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: rgba(255, 255, 255, 0.65);
}

.field-value {
    font-size: 14px;
    font-weight: 500;
    color: rgba(255, 255, 255, 0.92);
    line-height: 1.45;
    text-transform: capitalize;
}

.field-value.ref-code {
    font-family: 'SFMono-Regular', 'Consolas', 'Liberation Mono', monospace;
    font-size: 15px;
    font-weight: 700;
    letter-spacing: 0.06em;
    text-transform: none;
}

.amount-hero {
    font-size: clamp(2rem, 4.5vw, 2.75rem);
    font-weight: 800;
    letter-spacing: -0.035em;
    line-height: 1.05;
    color: #ffffff;
}

.trust-row {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 11px;
    font-weight: 500;
    color: rgba(255, 255, 255, 0.65);
}

.safe-copy {
    font-size: 10px;
    color: rgba(255, 255, 255, 0.5);
    letter-spacing: 0.01em;
    padding-top: 2px;
}

@media (prefers-reduced-motion: no-preference) {
    .brand-sidebar {
        animation: sidebarIn 0.48s cubic-bezier(0.22, 1, 0.36, 1) both;
    }
}

@keyframes sidebarIn {
    from {
        opacity: 0;
        transform: translateX(-24px);
    }
    to {
        opacity: 1;
        transform: translateX(0);
    }
}
</style>
