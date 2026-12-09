<script setup lang="ts">
import { computed, ref } from "vue";
import { UiSwitch, useDock, useSonner } from "@rosalana/ui";

const sonner = useSonner();

const reviewers = ref([
  { name: "Anna Novak", approved: true },
  { name: "Tom Berger", approved: true },
  { name: "Mia Kral", approved: true },
  { name: "Jan Horak", approved: false },
]);
const published = ref(false);

// Every approval is confirmed by a toast, stacked above the dock once it shows.
function approve(reviewer: { name: string; approved: boolean }, approved: boolean) {
  reviewer.approved = approved;
  sonner.default(approved ? `${reviewer.name} approved` : `${reviewer.name} withdrew the approval`);
}

const ready = computed(
  () => !published.value && reviewers.value.every((reviewer) => reviewer.approved),
);

// Stands in for the request; the app shows its flash message as a success toast.
function publish() {
  return new Promise<void>((done) =>
    setTimeout(() => {
      published.value = true;
      sonner.success("Document published", { description: "Everyone in the workspace can read it." });
      done();
    }, 1200),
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
      v-for="reviewer in reviewers"
      :key="reviewer.name"
      class="flex items-center justify-between px-4 py-3"
    >
      <span class="text-sm">{{ reviewer.name }}</span>
      <UiSwitch
        :model-value="reviewer.approved"
        :disabled="published"
        :aria-label="`${reviewer.name} approved`"
        @update:model-value="approve(reviewer, !!$event)"
      />
    </li>
  </ul>
</template>
