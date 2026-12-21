<script setup lang="ts">
import { LockIcon, X } from '@lucide/vue';
import { computed } from 'vue';
import PaymentLayout from '@/components/PaymentLayout.vue';
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog';
import { formatMoney } from '@/lib/formatMoney';

// The same page PayHub shows to a client, built from the unsaved form values.
const props = defineProps<{
    name: string;
    primaryColor: string;
    secondaryColor: string;
    logoUrl: string | null;
}>();

const open = defineModel<boolean>('open', { default: false });

const HEX = /^#[0-9a-f]{6}$/i;
const FALLBACK = '#334155';

// A half typed color must not break the page, so it falls back until it is a full #RRGGBB.
const primary = computed(() =>
    HEX.test(props.primaryColor) ? props.primaryColor : FALLBACK,
);
const secondary = computed(() =>
    HEX.test(props.secondaryColor) ? props.secondaryColor : '',
);
const money = formatMoney(9999, 'usd');
</script>

<template>
    <Dialog v-model:open="open">
        <DialogContent
            :show-close-button="false"
            class="fixed inset-0 top-0 left-0 z-50 h-svh w-full max-w-none translate-x-0 translate-y-0 gap-0 overflow-y-auto rounded-none border-0 p-0 sm:max-w-none"
        >
            <DialogTitle class="sr-only">Payment page preview</DialogTitle>

            <button
                type="button"
                class="fixed top-4 right-4 z-50 inline-flex items-center gap-1.5 rounded-md border border-white/20 bg-black/40 px-3 py-1.5 text-xs font-medium text-white backdrop-blur transition-colors hover:bg-black/60 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
                @click="open = false"
            >
                <X class="size-3.5" aria-hidden="true" />
                Close preview
            </button>

            <PaymentLayout
                :brand="{
                    name: name || 'Your brand',
                    logoUrl,
                    primaryColor: primary,
                    secondaryColor: secondary || primary,
                }"
                :payment="{
                    referenceCode: '#123456',
                    amount: 9999,
                    currency: 'usd',
                    service: 'Website Design',
                    package: 'Premium',
                }"
            >
                <div class="space-y-6">
                    <div>
                        <h2
                            class="text-2xl font-bold tracking-tight text-slate-900"
                        >
                            Complete your payment
                        </h2>
                        <p
                            class="mt-1.5 text-sm leading-relaxed text-slate-500"
                        >
                            Enter your card details below to pay securely.
                        </p>
                    </div>

                    <!-- Card input stand ins. The real card form is not part of the preview. -->
                    <div class="space-y-3" aria-hidden="true">
                        <div class="skeleton-row h-12 rounded-lg"></div>
                        <div class="grid grid-cols-2 gap-3">
                            <div class="skeleton-row h-12 rounded-lg"></div>
                            <div class="skeleton-row h-12 rounded-lg"></div>
                        </div>
                        <div class="skeleton-row h-12 rounded-lg"></div>
                    </div>

                    <button
                        type="button"
                        disabled
                        class="w-full rounded-md py-3 text-sm font-semibold tracking-wide text-white opacity-90"
                        :style="{ backgroundColor: secondary || primary }"
                    >
                        Pay {{ money.code }} {{ money.amount }}
                    </button>

                    <p
                        class="flex items-center justify-center gap-1.5 text-center text-xs leading-relaxed text-slate-600"
                    >
                        <LockIcon class="size-3 shrink-0" aria-hidden="true" />
                        Your card details are never stored · 256-bit SSL
                    </p>
                </div>
            </PaymentLayout>
        </DialogContent>
    </Dialog>
</template>

<style scoped>
.skeleton-row {
    background: #f1f5f9;
}

@media (prefers-reduced-motion: no-preference) {
    .skeleton-row {
        background: linear-gradient(
            90deg,
            #f1f5f9 25%,
            #e2e8f0 50%,
            #f1f5f9 75%
        );
        background-size: 200% 100%;
        animation: shimmer 1.4s ease-in-out infinite;
    }
}

@keyframes shimmer {
    0% {
        background-position: 200% 0;
    }
    100% {
        background-position: -200% 0;
    }
}
</style>
