<script setup lang="ts">
import { Head, Link, router } from '@inertiajs/vue3';
import { Palette, Pencil, Power, PowerOff } from '@lucide/vue';
import { ref } from 'vue';
import ArchiveBrandDialog from '@/components/ArchiveBrandDialog.vue';
import EmptyState from '@/components/EmptyState.vue';
import PageHeader from '@/components/PageHeader.vue';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
    Table,
    TableBody,
    TableCaption,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import { dashboard } from '@/routes';
import { archived, create, edit, index } from '@/routes/brands';
import type { BrandPage, BrandRow } from '@/types';

const props = defineProps<{
    brands: BrandPage;
    search: string;
}>();

defineOptions({
    layout: {
        breadcrumbs: [
            { title: 'Dashboard', href: dashboard() },
            { title: 'Brands', href: index() },
        ],
    },
});

const term = ref(props.search);

// One dialog for the whole table. It follows the row that opened it.
const selected = ref<BrandRow | null>(null);
const dialogOpen = ref(false);

function askArchive(row: BrandRow): void {
    selected.value = row;
    dialogOpen.value = true;
}

function restore(row: BrandRow): void {
    router.patch(
        archived(row.id).url,
        { archived: false },
        { preserveState: true },
    );
}

function visit(page = 1): void {
    router.get(
        index().url,
        { search: term.value || undefined, page: page > 1 ? page : undefined },
        { preserveState: true, replace: true },
    );
}
</script>

<template>
    <Head title="Brands" />

    <div class="mx-auto w-full max-w-7xl space-y-6 p-4 md:p-6">
        <PageHeader
            title="Brands"
            description="One shared list of brands for every deployment."
        >
            <template #actions>
                <Button as-child>
                    <Link :href="create()">Add brand</Link>
                </Button>
            </template>
        </PageHeader>

        <form
            class="flex max-w-md items-center gap-2"
            role="search"
            @submit.prevent="visit()"
        >
            <label for="brand-search" class="sr-only">Search by name</label>
            <Input
                id="brand-search"
                v-model="term"
                type="search"
                placeholder="Search by name"
            />
            <Button type="submit" variant="outline">Search</Button>
        </form>

        <EmptyState
            v-if="brands.total === 0"
            :icon="Palette"
            :title="search ? 'No brands match.' : 'No brands yet.'"
            :description="
                search
                    ? 'Try a different name.'
                    : 'Brands you add here will show up in this list.'
            "
        />

        <section
            v-else
            class="overflow-hidden rounded-2xl border border-border/70 bg-card shadow-sm"
        >
            <div class="overflow-x-auto">
                <Table>
                    <TableCaption class="sr-only">
                        Every brand, by name.
                    </TableCaption>
                    <TableHeader>
                        <TableRow class="hover:bg-transparent">
                            <TableHead scope="col" class="px-1.5 sm:px-4"
                                >Name</TableHead
                            >
                            <TableHead
                                scope="col"
                                class="hidden px-4 md:table-cell"
                            >
                                Website
                            </TableHead>
                            <TableHead scope="col" class="px-1.5 sm:px-4">
                                Colors
                            </TableHead>
                            <TableHead scope="col" class="px-1.5 sm:px-4">
                                Status
                            </TableHead>
                            <TableHead
                                scope="col"
                                class="px-1.5 text-right sm:px-4"
                            >
                                Actions
                            </TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        <TableRow
                            v-for="row in brands.data"
                            :key="row.id"
                            class="border-border/50"
                        >
                            <TableCell
                                class="px-2 py-3 text-sm font-medium sm:px-4"
                            >
                                <div class="flex items-center gap-3">
                                    <img
                                        v-if="row.logoHref"
                                        :src="row.logoHref"
                                        alt=""
                                        class="size-8 rounded border border-border bg-white object-contain"
                                    />
                                    <span>{{ row.name }}</span>
                                </div>
                            </TableCell>
                            <TableCell
                                class="hidden px-4 py-3 text-sm md:table-cell"
                            >
                                {{ row.websiteUrl ?? '—' }}
                            </TableCell>
                            <TableCell class="px-2 py-3 text-sm sm:px-4">
                                <div class="flex items-center gap-2">
                                    <span
                                        class="size-5 rounded border border-border"
                                        :style="{
                                            backgroundColor: row.primaryColor,
                                        }"
                                        aria-hidden="true"
                                    />
                                    <span class="max-sm:sr-only">{{
                                        row.primaryColor
                                    }}</span>
                                    <template v-if="row.secondaryColor">
                                        <span
                                            class="size-5 rounded border border-border"
                                            :style="{
                                                backgroundColor:
                                                    row.secondaryColor,
                                            }"
                                            aria-hidden="true"
                                        />
                                        <span class="max-sm:sr-only">{{
                                            row.secondaryColor
                                        }}</span>
                                    </template>
                                </div>
                            </TableCell>
                            <TableCell class="px-2 py-3 text-sm sm:px-4">
                                <Badge
                                    :variant="
                                        row.archived ? 'outline' : 'default'
                                    "
                                >
                                    {{ row.archived ? 'Inactive' : 'Active' }}
                                </Badge>
                            </TableCell>
                            <TableCell class="px-1.5 py-3 sm:px-4">
                                <div
                                    class="flex items-center justify-end gap-1 sm:gap-2"
                                >
                                    <Button
                                        variant="outline"
                                        size="icon-sm"
                                        as-child
                                    >
                                        <Link
                                            :href="edit(row.id)"
                                            :aria-label="`Edit ${row.name}`"
                                            title="Edit"
                                        >
                                            <Pencil />
                                        </Link>
                                    </Button>
                                    <Button
                                        v-if="row.archived"
                                        variant="outline"
                                        size="icon-sm"
                                        :aria-label="`Make ${row.name} active`"
                                        title="Make active"
                                        @click="restore(row)"
                                    >
                                        <Power />
                                    </Button>
                                    <Button
                                        v-else
                                        variant="outline"
                                        size="icon-sm"
                                        :aria-label="`Make ${row.name} inactive`"
                                        title="Make inactive"
                                        @click="askArchive(row)"
                                    >
                                        <PowerOff />
                                    </Button>
                                </div>
                            </TableCell>
                        </TableRow>
                    </TableBody>
                </Table>
            </div>
        </section>

        <ArchiveBrandDialog
            v-if="selected"
            v-model:open="dialogOpen"
            :name="selected.name"
            :archived-href="archived(selected.id).url"
        />

        <nav
            v-if="brands.lastPage > 1"
            class="flex items-center justify-between gap-2"
            aria-label="Pagination"
        >
            <Button
                variant="outline"
                :disabled="brands.page <= 1"
                @click="visit(brands.page - 1)"
            >
                Previous
            </Button>
            <span class="text-sm text-muted-foreground">
                Page {{ brands.page }} of {{ brands.lastPage }}
            </span>
            <Button
                variant="outline"
                :disabled="brands.page >= brands.lastPage"
                @click="visit(brands.page + 1)"
            >
                Next
            </Button>
        </nav>
    </div>
</template>
