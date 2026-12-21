<script setup lang="ts">
import { router } from '@inertiajs/vue3';
import { ref } from 'vue';
import { Button } from '@/components/ui/button';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { Spinner } from '@/components/ui/spinner';

const props = defineProps<{
    name: string;
    // The brand's archived path. PATCH to it with `archived: true`.
    archivedHref: string;
}>();

const open = defineModel<boolean>('open', { default: false });

const saving = ref(false);

function archive(): void {
    router.patch(
        props.archivedHref,
        { archived: true },
        {
            preserveState: true,
            onStart: () => (saving.value = true),
            onFinish: () => {
                saving.value = false;
                open.value = false;
            },
        },
    );
}
</script>

<template>
    <Dialog v-model:open="open">
        <DialogContent>
            <DialogHeader>
                <DialogTitle>Archive {{ name }}?</DialogTitle>
                <DialogDescription as="div">
                    <ul class="list-disc space-y-1 pl-5">
                        <li>
                            It stays in the list marked Archived, and you can
                            restore it any time.
                        </li>
                        <li>
                            Deployments still receive it, so old payments keep
                            their brand.
                        </li>
                    </ul>
                </DialogDescription>
            </DialogHeader>
            <DialogFooter>
                <Button
                    variant="outline"
                    :disabled="saving"
                    @click="open = false"
                >
                    Cancel
                </Button>
                <Button :disabled="saving" @click="archive">
                    <Spinner v-if="saving" />
                    Archive
                </Button>
            </DialogFooter>
        </DialogContent>
    </Dialog>
</template>
