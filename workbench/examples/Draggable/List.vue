<script setup lang="ts">
import { ref } from "vue";
import { UiDraggable, UiDraggableItem, UiIcon, type DraggableChange } from "@rosalana/ui";

type Step = { id: number; title: string; locked?: boolean };

const steps = ref<Step[]>([
  { id: 1, title: "Create a workspace", locked: true },
  { id: 2, title: "Invite team members" },
  { id: 3, title: "Connect billing" },
  { id: 4, title: "Import projects" },
]);

const saved = ref("Drag a step to change the order.");

// Runs once after the drop, the place to send the new order to the server
function save(change: DraggableChange<Step>) {
  if (change.type !== "moved") return;
  saved.value = `${change.value.title}: ${change.from + 1} → ${change.to + 1}`;
}
</script>

<template>
  <div class="flex w-full max-w-sm flex-col gap-3">
    <UiDraggable v-model="steps" as="ul" class="flex flex-col gap-2" @change="save">
      <UiDraggableItem
        v-for="step in steps"
        :key="step.id"
        as="li"
        :value="step"
        :disabled="step.locked"
        class="flex items-center justify-between rounded-xl border bg-background px-4 py-2.5 text-sm"
      >
        {{ step.title }}
        <UiIcon v-if="step.locked" name="lucide:lock" class="text-theme" />
      </UiDraggableItem>
    </UiDraggable>
    <p class="text-center text-sm text-theme">{{ saved }}</p>
  </div>
</template>
