<script setup lang="ts">
import { ref } from "vue";
import { UiColorInput, UiLabel } from "@rosalana/ui";

const label = ref<string | null>("#0ea5e9");
const banner = ref<string | null>(null);
</script>

<template>
  <div class="grid w-full max-w-lg gap-4 sm:grid-cols-2">
    <div class="flex flex-col gap-1.5">
      <UiLabel for="label-color">Label color</UiLabel>
      <!-- Picked only in the popover, opaque, and can be cleared -->
      <UiColorInput id="label-color" v-model="label" :manual="false" :alpha="false" show-clear />
    </div>
    <div class="flex flex-col gap-1.5">
      <UiLabel for="banner-color">Banner overlay</UiLabel>
      <UiColorInput id="banner-color" v-model="banner" format="rgb" placeholder="No overlay" show-clear />
    </div>
  </div>
</template>
