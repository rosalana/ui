<script setup lang="ts">
import { ref } from "vue";
import { UiColorInput, UiLabel } from "@rosalana/ui";

const presets = ["slate", "red", "rgb(249, 115, 22)", "hsl(43, 96%, 56%)", "lime", "oklch(0.7 0.17 162)", "blue", "purple"];

const accent = ref<string | null>("#6366f1");
const label = ref<string | null>(null);
</script>

<template>
  <div class="grid w-full max-w-lg gap-4 sm:grid-cols-2">
    <div class="flex flex-col gap-1.5">
      <UiLabel for="brand-accent">Brand accent</UiLabel>
      <UiColorInput id="brand-accent" v-model="accent" :presets="presets" />
    </div>
    <div class="flex flex-col gap-1.5">
      <UiLabel for="project-label">Project label</UiLabel>
      <!-- Only the presets: a pick closes the popover -->
      <UiColorInput id="project-label" v-model="label" :presets="presets" :spectrum="false" :manual="false" />
    </div>
  </div>
</template>
