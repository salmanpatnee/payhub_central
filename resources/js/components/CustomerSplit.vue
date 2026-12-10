<script setup lang="ts">
import type { Customers } from '@/types';

// New customers are highlighted in blue (a neutral count), existing ones stay grey.
defineProps<{
    customers: Customers;
}>();
</script>

<template>
    <p class="flex flex-wrap items-center gap-2 text-xs font-medium">
        <span
            class="inline-flex items-center gap-1 rounded-full bg-info-soft px-2 py-0.5 text-info"
        >
            <span class="font-bold tabular-nums">{{ customers.new }}</span>
            new
        </span>
        <span
            class="inline-flex items-center gap-1 rounded-full bg-muted px-2 py-0.5 text-muted-foreground"
        >
            <span class="font-bold tabular-nums">{{ customers.existing }}</span>
            existing
        </span>
        <span class="sr-only">customers</span>
    </p>
</template>
