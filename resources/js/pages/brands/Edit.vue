<script setup lang="ts">
import { Head, setLayoutProps } from '@inertiajs/vue3';
import { watchEffect } from 'vue';
import BrandController from '@/actions/App/Http/Controllers/BrandController';
import BrandForm from '@/components/BrandForm.vue';
import PageHeader from '@/components/PageHeader.vue';
import { dashboard } from '@/routes';
import { edit, index } from '@/routes/brands';
import type { BrandEdit } from '@/types';

const props = defineProps<{
    brand: BrandEdit;
}>();

watchEffect(() => {
    setLayoutProps({
        breadcrumbs: [
            { title: 'Dashboard', href: dashboard() },
            { title: 'Brands', href: index() },
            { title: props.brand.name, href: edit(props.brand.id) },
        ],
    });
});
</script>

<template>
    <Head :title="`Edit ${brand.name}`" />

    <div class="mx-auto w-full max-w-7xl space-y-6 p-4 md:p-6">
        <PageHeader
            :title="`Edit ${brand.name}`"
            description="The slug does not change, even if you rename the brand."
        />

        <BrandForm
            :action="BrandController.update.form(brand.id)"
            :brand="brand"
            submit-label="Save"
        />
    </div>
</template>
