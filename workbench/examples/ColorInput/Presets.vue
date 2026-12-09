<script setup lang="ts">
import { ref } from "vue";
import { UiColorInput, UiLabel } from "@rosalana/ui";

const labels = ["slate", "red", "orange", "amber", "green", "teal", "blue", "purple"];
const project = ref<string | null>(null);
const brand = ref<string | null>("#6366f1");
</script>

<template>
  <div class="grid w-full max-w-lg gap-4 sm:grid-cols-2">
    <div class="flex flex-col gap-1.5">
      <UiLabel for="project-label">Project label</UiLabel>
      <!-- Only the presets: a pick closes the popover -->
      <UiColorInput id="project-label" v-model="project" :presets="labels" :spectrum="false" :manual="false" />
    </div>
    <div class="flex flex-col gap-1.5">
      <UiLabel for="brand-accent">Brand accent</UiLabel>
      <UiColorInput id="brand-accent" v-model="brand" :presets="['indigo', 'violet', 'pink', 'orange']" />
    </div>
  </div>
</template>
