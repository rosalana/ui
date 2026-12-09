<script setup lang="ts">
import { ref } from "vue";
import { UiColorPicker } from "@rosalana/ui";

const accent = ref("#6366f1");
</script>

<template>
  <div class="flex flex-col items-center gap-3">
    <UiColorPicker v-model="accent" class="rounded-2xl border border-border bg-background shadow-[0_2px_8px_-3px,0_4px_20px_-4px] shadow-muted/40" />
    <div class="flex items-center gap-2.5 whitespace-nowrap rounded-xl border border-border bg-background px-3 py-2 shadow-[0_2px_8px_-3px,0_4px_20px_-4px] shadow-muted/40">
      <span class="size-5 shrink-0 rounded-md transition-colors" :style="{ backgroundColor: accent }" />
      <span class="text-sm font-medium">Accent</span>
      <code class="ml-2 font-mono text-xs text-theme">{{ accent }}</code>
    </div>
  </div>
</template>
