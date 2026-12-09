<script setup lang="ts">
import { ref } from "vue";
import { UiColorInput, UiLabel } from "@rosalana/ui";

const color = ref<string | null>("#6366f1");
</script>

<template>
  <div class="flex w-full max-w-xs flex-col gap-3">
    <div class="flex flex-col gap-1.5">
      <UiLabel for="workspace-color">Workspace color</UiLabel>
      <UiColorInput id="workspace-color" v-model="color" />
    </div>
    <div
      class="rounded-xl px-4 py-3 text-sm font-medium text-white transition-colors"
      :style="{ backgroundColor: color ?? undefined }"
    >
      Design Studio
    </div>
  </div>
</template>
