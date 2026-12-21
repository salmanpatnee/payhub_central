<script setup lang="ts">
import { Head } from '@inertiajs/vue3';
import BrandController from '@/actions/App/Http/Controllers/BrandController';
import BrandForm from '@/components/BrandForm.vue';
import PageHeader from '@/components/PageHeader.vue';
import { dashboard } from '@/routes';
import { create, index } from '@/routes/brands';

defineOptions({
    layout: {
        breadcrumbs: [
            { title: 'Dashboard', href: dashboard() },
            { title: 'Brands', href: index() },
            { title: 'Add brand', href: create() },
        ],
    },
});
</script>

<template>
    <Head title="Add brand" />

    <div class="mx-auto w-full max-w-7xl space-y-6 p-4 md:p-6">
        <PageHeader
            title="Add brand"
            description="Every deployment will show this brand once it syncs."
        />

        <BrandForm
            :action="BrandController.store.form()"
            submit-label="Add brand"
        />
    </div>
</template>
