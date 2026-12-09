<script setup lang="ts">
import { computed, ref } from "vue";
import { UiColorInput, UiLabel } from "@rosalana/ui";

const brand = ref<string | null>(null);
const missing = computed(() => !brand.value);
</script>

<template>
  <div class="grid w-full max-w-lg gap-4 sm:grid-cols-2">
    <div class="flex flex-col gap-1.5">
      <UiLabel for="brand-color">Brand color</UiLabel>
      <UiColorInput id="brand-color" v-model="brand" required :variant="missing ? 'destructive' : 'default'" />
      <p v-if="missing" class="text-xs text-destructive">Pick the color of your brand.</p>
    </div>
    <div class="flex flex-col gap-1.5">
      <UiLabel for="plan-color">Plan color</UiLabel>
      <UiColorInput id="plan-color" model-value="#a855f7" disabled />
      <p class="text-xs text-theme">Set by your billing plan.</p>
    </div>
  </div>
</template>
