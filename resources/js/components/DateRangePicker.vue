<script setup lang="ts">
import { router, usePage } from '@inertiajs/vue3';
import { computed, ref, watch } from 'vue';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { todayInputValue } from '@/lib/formatWindowRange';
import type { DateRange } from '@/types';

const props = defineProps<{
    range: DateRange | null;
}>();

const page = usePage();

const today = todayInputValue();

const toInput = ref<InstanceType<typeof Input> | null>(null);

// Once a full start day is set, move on to the end day and open its calendar. Years under 2000 are
// skipped so typing "2026" does not jump away after the first digit.
function startPicked(): void {
    if (from.value >= '2000-01-01') {
        const input = toInput.value?.$el as HTMLInputElement | undefined;

        input?.focus();

        try {
            input?.showPicker();
        } catch {
            // The browser refused to open it: the focused field is enough.
        }
    }
}

const from = ref(props.range?.from ?? '');
const to = ref(props.range?.to ?? '');

watch(
    () => props.range,
    (range) => {
        from.value = range?.from ?? '';
        to.value = range?.to ?? '';
    },
);

// The server's messages for a refused range (it sends the visitor back here).
const error = computed(() => {
    const errors = page.props.errors as Record<string, string | undefined>;

    return errors.to ?? errors.from ?? null;
});

const path = computed(() => page.url.split('?')[0]);

function apply(): void {
    router.get(
        path.value,
        { from: from.value, to: to.value },
        { preserveScroll: true },
    );
}

function clear(): void {
    router.get(path.value, {}, { preserveScroll: true });
}
</script>

<template>
    <form
        class="flex flex-wrap items-end gap-3"
        aria-label="Date range"
        @submit.prevent="apply"
    >
        <label class="space-y-1 text-xs font-medium text-muted-foreground">
            From
            <Input
                v-model="from"
                type="date"
                required
                :max="to || today"
                @change="startPicked"
                class="w-40 bg-card"
            />
        </label>
        <label class="space-y-1 text-xs font-medium text-muted-foreground">
            To
            <Input
                ref="toInput"
                v-model="to"
                type="date"
                required
                :min="from || undefined"
                :max="today"
                class="w-40 bg-card"
            />
        </label>
        <Button type="submit" :disabled="!from || !to">Apply</Button>
        <Button v-if="range" type="button" variant="outline" @click="clear">
            Clear
        </Button>
        <p v-if="error" class="w-full text-sm text-danger" role="alert">
            {{ error }}
        </p>
    </form>
</template>
