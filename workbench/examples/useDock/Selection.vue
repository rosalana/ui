<script setup lang="ts">
import { ref } from "vue";
import { UiCheckbox, UiLabel, useDock, useSonner } from "@rosalana/ui";

const sonner = useSonner();

const meetings = ref([
  { id: 1, name: "Sprint planning", time: "09:00" },
  { id: 2, name: "Design review", time: "10:30" },
  { id: 3, name: "Client call", time: "13:00" },
  { id: 4, name: "Weekly sync", time: "15:15" },
]);
const selected = ref<number[]>([]);

function toggle(id: number, checked: boolean | "indeterminate") {
  selected.value = checked
    ? [...selected.value, id]
    : selected.value.filter((i) => i !== id);
}

// The selection stays, so the dock stays too and the toast stacks above it.
async function copyLinks() {
  const links = selected.value.map((id) => `${location.origin}/meetings/${id}`);
  await navigator.clipboard.writeText(links.join("\n"));
  sonner.default(`${links.length} links copied`);
}

// Stands in for the request; the app shows its flash message as a success toast.
function archive() {
  return new Promise<void>((done) =>
    setTimeout(() => {
      const count = selected.value.length;
      meetings.value = meetings.value.filter((m) => !selected.value.includes(m.id));
      selected.value = [];
      sonner.success(`${count} meetings archived`);
      done();
    }, 1000),
  );
}

useDock(
  () => selected.value.length > 0,
  () => ({
    title: `${selected.value.length} selected`,
    actions: [
      { label: "Clear", variant: "ghost", onClick: () => (selected.value = []) },
      { label: "Copy links", icon: "lucide:link", onClick: copyLinks },
      { label: "Archive", icon: "lucide:archive", variant: "default", onClick: archive },
    ],
  }),
);
</script>

<template>
  <ul class="w-full max-w-sm divide-y divide-border rounded-xl border">
    <li v-for="meeting in meetings" :key="meeting.id" class="flex items-center gap-3 px-4 py-3">
      <UiCheckbox
        :id="`meeting-${meeting.id}`"
        :model-value="selected.includes(meeting.id)"
        @update:model-value="toggle(meeting.id, $event)"
      />
      <UiLabel :for="`meeting-${meeting.id}`" class="flex-1">{{ meeting.name }}</UiLabel>
      <span class="text-xs text-theme">{{ meeting.time }}</span>
    </li>
  </ul>
</template>
