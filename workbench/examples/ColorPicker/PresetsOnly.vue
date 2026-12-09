<script setup lang="ts">
import { ref } from "vue";
import { UiColorPicker } from "@rosalana/ui";

// Only the presets, no area or sliders
const labels = ["slate", "red", "orange", "amber", "green", "teal", "blue", "purple"];
const label = ref<string | null>(null);
</script>

<template>
  <div class="flex flex-col items-center gap-3">
    <UiColorPicker v-model="label" :presets="labels" :spectrum="false" class="rounded-2xl border border-border bg-background shadow-[0_2px_8px_-3px,0_4px_20px_-4px] shadow-muted/40" />
    <div class="flex items-center gap-2.5 whitespace-nowrap rounded-xl border border-border bg-background px-3 py-2 shadow-[0_2px_8px_-3px,0_4px_20px_-4px] shadow-muted/40">
      <span class="size-5 shrink-0 rounded-md bg-muted border transition-colors" :style="{ backgroundColor: label ?? undefined }" />
      <code class="font-mono text-xs text-theme">{{ label ?? "Select color" }}</code>
    </div>
  </div>
</template>
