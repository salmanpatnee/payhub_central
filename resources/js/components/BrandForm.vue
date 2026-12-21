<script setup lang="ts">
import { Form, Link } from '@inertiajs/vue3';
import { onBeforeUnmount, ref } from 'vue';
import BrandPaymentPreview from '@/components/BrandPaymentPreview.vue';
import type { BrandEdit } from '@/types';
import InputError from '@/components/InputError.vue';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';
import { index } from '@/routes/brands';

const props = defineProps<{
    // The Wayfinder form definition (`BrandController.store.form()`).
    action: { action: string; method: 'get' | 'post' };
    submitLabel: string;
    // Filled on the edit page.
    brand?: BrandEdit;
}>();

const primary = ref(props.brand?.primaryColor ?? '');
const secondary = ref(props.brand?.secondaryColor ?? '');
const name = ref(props.brand?.name ?? '');
const previewOpen = ref(false);

// The logo in the preview: the file just chosen (a browser only link), else the saved one.
const chosenLogo = ref<string | null>(null);

function pickLogo(event: Event): void {
    if (chosenLogo.value) {
        URL.revokeObjectURL(chosenLogo.value);
    }

    const file = (event.target as HTMLInputElement).files?.[0];
    chosenLogo.value = file ? URL.createObjectURL(file) : null;
}

onBeforeUnmount(() => {
    if (chosenLogo.value) {
        URL.revokeObjectURL(chosenLogo.value);
    }
});

const colorExample = '#1D4ED8';
const websiteExample = 'https://brand.example';
</script>

<template>
    <Form
        v-bind="action"
        :options="{ preserveState: 'errors' }"
        class="max-w-xl space-y-6"
        v-slot="{ errors, processing }"
    >
        <div class="grid gap-2">
            <Label for="name">Name</Label>
            <Input
                id="name"
                v-model="name"
                name="name"
                required
                autofocus
                maxlength="255"
                autocomplete="off"
            />
            <InputError :message="errors.name" />
        </div>

        <div class="grid gap-2">
            <Label for="website_url">Website (optional)</Label>
            <Input
                id="website_url"
                name="website_url"
                :default-value="brand?.websiteUrl ?? undefined"
                type="url"
                maxlength="255"
                autocomplete="off"
                :placeholder="websiteExample"
            />
            <InputError :message="errors.website_url" />
        </div>

        <div class="grid gap-2">
            <Label for="primary_color">Primary color</Label>
            <div class="flex items-center gap-2">
                <Input
                    id="primary_color"
                    v-model="primary"
                    name="primary_color"
                    required
                    maxlength="7"
                    autocomplete="off"
                    :placeholder="colorExample"
                />
                <span
                    class="size-9 shrink-0 rounded-md border border-border"
                    :style="{ backgroundColor: primary }"
                    aria-hidden="true"
                />
            </div>
            <InputError :message="errors.primary_color" />
        </div>

        <div class="grid gap-2">
            <Label for="secondary_color">Secondary color (optional)</Label>
            <div class="flex items-center gap-2">
                <Input
                    id="secondary_color"
                    v-model="secondary"
                    name="secondary_color"
                    maxlength="7"
                    autocomplete="off"
                    :placeholder="colorExample"
                />
                <span
                    class="size-9 shrink-0 rounded-md border border-border"
                    :style="{ backgroundColor: secondary }"
                    aria-hidden="true"
                />
            </div>
            <InputError :message="errors.secondary_color" />
        </div>

        <div class="grid gap-2">
            <Label for="logo">{{
                brand?.logoHref ? 'Replace logo (optional)' : 'Logo (optional)'
            }}</Label>
            <img
                v-if="brand?.logoHref"
                :src="brand.logoHref"
                alt="Current logo"
                class="size-16 rounded border border-border bg-white object-contain"
            />
            <Input
                id="logo"
                name="logo"
                type="file"
                @change="pickLogo"
                accept=".jpg,.jpeg,.png,.webp,.svg,image/jpeg,image/png,image/webp,image/svg+xml"
            />
            <p class="text-xs text-muted-foreground">
                JPG, PNG, WEBP or SVG, up to 2 MB.
            </p>
            <InputError :message="errors.logo" />
        </div>

        <div class="flex flex-wrap items-center gap-3">
            <Button type="submit" :disabled="processing">
                <Spinner v-if="processing" />
                {{ submitLabel }}
            </Button>
            <Button type="button" variant="outline" @click="previewOpen = true">
                Preview
            </Button>
            <Button variant="outline" as-child>
                <Link :href="index()">Cancel</Link>
            </Button>
        </div>
    </Form>

    <BrandPaymentPreview
        v-model:open="previewOpen"
        :name="name"
        :primary-color="primary"
        :secondary-color="secondary"
        :logo-url="chosenLogo ?? brand?.logoHref ?? null"
    />
</template>
