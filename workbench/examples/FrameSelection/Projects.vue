<script setup lang="ts">
import { computed, ref } from "vue";
import { UiButton, UiFrameSelection, UiFrameSelectionItem, UiLabel, UiSwitch } from "@rosalana/ui";
import { plural } from "@rosalana/ui/helpers";

const projects = [
  { id: 1, name: "Website", updated: "Today" },
  { id: 2, name: "Mobile app", updated: "Yesterday" },
  { id: 3, name: "Onboarding", updated: "2 days ago" },
  { id: 4, name: "Billing", updated: "Last week" },
  { id: 5, name: "Help center", updated: "Last week" },
  { id: 6, name: "Brand refresh", updated: "In May" },
  { id: 7, name: "Analytics", updated: "In April" },
  { id: 8, name: "Q1 report", updated: "In March" },
];

const selected = ref<string[]>([]);
const dragging = ref(false);
const locked = ref(false);

const isSelected = (id: number) => selected.value.includes(String(id));
const label = computed(
  () => `Archive ${selected.value.length} ${plural(selected.value.length, { one: "project", other: "projects" })}`,
);

// Called while the frame is dragged and once more when it is released.
function onSelection(payload: { selectedKeys: (string | undefined)[] }) {
  selected.value = payload.selectedKeys.filter((key): key is string => !!key);
}
</script>

<template>
  <div class="flex w-full max-w-lg flex-col gap-4">
    <div class="flex items-center gap-2">
      <UiSwitch id="lock-projects" v-model="locked" />
      <UiLabel for="lock-projects">Lock the list</UiLabel>
    </div>

    <UiFrameSelection
      :disabled="locked"
      class="grid grid-cols-2 gap-3 select-none sm:grid-cols-4"
      @selecting="dragging = $event"
      @update:selection="onSelection"
      @end:selection="onSelection"
    >
      <UiFrameSelectionItem v-for="project in projects" :key="project.id" :selection-key="project.id">
        <div
          class="rounded-xl border p-3 transition"
          :class="[isSelected(project.id) ? 'border-primary bg-primary/10' : 'bg-background', locked && 'opacity-60']"
        >
          <p class="font-medium">{{ project.name }}</p>
          <p class="text-xs text-theme">{{ project.updated }}</p>
        </div>
      </UiFrameSelectionItem>
    </UiFrameSelection>

    <div class="flex items-center justify-between gap-3">
      <p class="text-sm text-theme">
        {{ locked ? "The list is locked." : dragging ? "Selecting..." : "Drag a frame over the projects, or click one." }}
      </p>
      <UiButton size="sm" :disabled="!selected.length">{{ label }}</UiButton>
    </div>
  </div>
</template>
