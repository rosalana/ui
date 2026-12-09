<script setup lang="ts">
import { ref } from "vue";
import { UiBadge, UiButton, UiToggle, useSelect, useSonner } from "@rosalana/ui";

const sonner = useSonner();

const colleagues = ref(["Anna", "Jan", "Eva", "Petr", "Marie", "Tomáš", "Lucie", "Ondřej"]);
const { selected, select, selectAll, clear, isSelected } = useSelect(colleagues);

function modeOf(event: MouseEvent) {
  if (event.shiftKey) return "shift";
  return event.metaKey || event.ctrlKey ? "ctrl" : "click";
}

function invite() {
  sonner.success(`${selected.value.join(", ")} invited to the meeting`);
  clear();
}
</script>

<template>
  <div class="w-full max-w-md space-y-4">
    <p class="text-sm text-theme">
      Click picks one colleague, Ctrl or Cmd adds another and Shift picks everyone in between.
    </p>
    <div class="flex flex-wrap gap-2">
      <UiToggle
        v-for="colleague in colleagues"
        :key="colleague"
        :model-value="isSelected(colleague)"
        @click="select(colleague, modeOf($event))"
      >
        {{ colleague }}
      </UiToggle>
    </div>
    <div class="flex flex-wrap items-center justify-between gap-3">
      <UiBadge variant="outline">{{ selected.length }} attendees</UiBadge>
      <div class="flex gap-2">
        <UiButton variant="ghost" size="sm" @click="selectAll">Select all</UiButton>
        <UiButton variant="ghost" size="sm" :disabled="!selected.length" @click="clear">Clear</UiButton>
        <UiButton size="sm" :disabled="!selected.length" @click="invite">Send invites</UiButton>
      </div>
    </div>
  </div>
</template>
