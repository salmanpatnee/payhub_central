<script setup lang="ts">
import type { Customers } from '@/types';

// New customers are highlighted in blue (a neutral count), existing ones stay grey.
// With `interactive` the two numbers are buttons that open the Customers card.
defineProps<{
    customers: Customers;
    interactive?: boolean;
}>();

defineEmits<{ open: [type: 'new' | 'existing'] }>();

const chip = 'inline-flex items-center gap-1 rounded-full px-2 py-0.5';
const action =
    'cursor-pointer transition-shadow hover:ring-1 hover:ring-border focus-visible:ring-[3px] focus-visible:ring-ring focus-visible:outline-none';
</script>

<template>
    <p class="flex flex-wrap items-center gap-2 text-xs font-medium">
        <component
            :is="interactive ? 'button' : 'span'"
            :type="interactive ? 'button' : undefined"
            :aria-label="interactive ? 'Show new customers' : undefined"
            :class="[chip, 'bg-info-soft text-info', interactive && action]"
            @click="interactive && $emit('open', 'new')"
        >
            <span class="font-bold tabular-nums">{{ customers.new }}</span>
            new
        </component>
        <component
            :is="interactive ? 'button' : 'span'"
            :type="interactive ? 'button' : undefined"
            :aria-label="interactive ? 'Show existing customers' : undefined"
            :class="[
                chip,
                'bg-muted text-muted-foreground',
                interactive && action,
            ]"
            @click="interactive && $emit('open', 'existing')"
        >
            <span class="font-bold tabular-nums">{{ customers.existing }}</span>
            existing
        </component>
        <span class="sr-only">customers</span>
    </p>
</template>
