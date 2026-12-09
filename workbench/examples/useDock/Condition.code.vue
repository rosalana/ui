<script setup lang="ts">
import { computed } from "vue";
import { router } from "@inertiajs/vue3";
import { UiSwitch, useDock } from "@rosalana/ui";

const props = defineProps<{
  document: {
    id: number;
    published: boolean;
    reviewers: { id: number; name: string; approved: boolean }[];
  };
}>();

const ready = computed(
  () =>
    !props.document.published &&
    props.document.reviewers.every((reviewer) => reviewer.approved),
);

// The flash message of the response confirms the approval as a toast, above the dock.
function approve(reviewerId: number, approved: boolean) {
  router.put(
    `/documents/${props.document.id}/reviewers/${reviewerId}/approval`,
    { approved },
    { preserveScroll: true },
  );
}

// Once published, the page props change and the dock's condition stops holding.
// The flash message of the response replaces the dock as a toast.
function publish() {
  return new Promise((done) =>
    router.post(`/documents/${props.document.id}/publish`, {}, { onFinish: done }),
  );
}

useDock(ready, {
  title: "All reviewers approved",
  description: "The document is waiting for you to publish it.",
  icon: "lucide:file-check",
  actions: [
    { label: "Publish document", icon: "lucide:send", variant: "default", onClick: publish },
  ],
});
</script>

<template>
  <ul class="w-full max-w-sm divide-y divide-border rounded-xl border">
    <li
      v-for="reviewer in props.document.reviewers"
      :key="reviewer.id"
      class="flex items-center justify-between px-4 py-3"
    >
      <span class="text-sm">{{ reviewer.name }}</span>
      <UiSwitch
        :model-value="reviewer.approved"
        :disabled="props.document.published"
        :aria-label="`${reviewer.name} approved`"
        @update:model-value="approve(reviewer.id, !!$event)"
      />
    </li>
  </ul>
</template>
