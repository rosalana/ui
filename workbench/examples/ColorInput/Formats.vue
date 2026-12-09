<script setup lang="ts">
import { ref } from "vue";
import { UiColorInput, UiLabel } from "@rosalana/ui";

// Any format goes in, a picked or typed color comes out in `format`
const hex = ref<string | null>("#f97316");
const rgb = ref<string | null>("rgb(34, 197, 94)");
const hsl = ref<string | null>("hsl(199, 89%, 48%)");
const oklch = ref<string | null>("oklch(0.66 0.2 330)");
</script>

<template>
  <div class="grid w-full max-w-lg gap-4 sm:grid-cols-2">
    <div class="flex flex-col gap-1.5">
      <UiLabel for="format-hex">hex</UiLabel>
      <UiColorInput id="format-hex" v-model="hex" format="hex" />
    </div>
    <div class="flex flex-col gap-1.5">
      <UiLabel for="format-rgb">rgb</UiLabel>
      <UiColorInput id="format-rgb" v-model="rgb" format="rgb" />
    </div>
    <div class="flex flex-col gap-1.5">
      <UiLabel for="format-hsl">hsl</UiLabel>
      <UiColorInput id="format-hsl" v-model="hsl" format="hsl" />
    </div>
    <div class="flex flex-col gap-1.5">
      <UiLabel for="format-oklch">oklch</UiLabel>
      <UiColorInput id="format-oklch" v-model="oklch" format="oklch" />
    </div>
  </div>
</template>
