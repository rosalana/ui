<script setup lang="ts">
import { ref } from "vue";
import { UiColorPicker } from "@rosalana/ui";

// Tailwind names and CSS colors, a pick is written as hex
const brand = ["indigo", "violet", "pink", "rose-400", "orange", "amber-400", "emerald", "#0ea5e9"];
const accent = ref("#6366f1");
</script>

<template>
  <div class="flex flex-col items-center gap-3">
    <UiColorPicker v-model="accent" :presets="brand" class="rounded-2xl border border-border bg-background shadow-[0_2px_8px_-3px,0_4px_20px_-4px] shadow-muted/40" />
    <div class="flex items-center gap-2.5 whitespace-nowrap rounded-xl border border-border bg-background px-3 py-2 shadow-[0_2px_8px_-3px,0_4px_20px_-4px] shadow-muted/40">
      <span class="size-5 shrink-0 rounded-md border transition-colors" :style="{ backgroundColor: accent }" />
      <code class="font-mono text-xs text-theme">{{ accent }}</code>
    </div>
  </div>
</template>
