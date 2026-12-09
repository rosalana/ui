<script setup lang="ts">
import { ref } from "vue";
import { UiColorInput, UiLabel } from "@rosalana/ui";

const pickOnly = ref<string | null>("#0ea5e9");
const opaque = ref<string | null>("#f97316");
const presetsOnly = ref<string | null>(null);
const clearable = ref<string | null>("#22c55e");
const invalid = ref<string | null>(null);
</script>

<template>
  <div class="grid w-full max-w-lg gap-4 sm:grid-cols-2">
    <div class="flex flex-col gap-1.5">
      <UiLabel for="option-pick-only">Picked only in the popover</UiLabel>
      <UiColorInput id="option-pick-only" v-model="pickOnly" :manual="false" />
    </div>
    <div class="flex flex-col gap-1.5">
      <UiLabel for="option-opaque">Without opacity</UiLabel>
      <UiColorInput id="option-opaque" v-model="opaque" :alpha="false" />
    </div>
    <div class="flex flex-col gap-1.5">
      <UiLabel for="option-presets-only">Presets only</UiLabel>
      <UiColorInput
        id="option-presets-only"
        v-model="presetsOnly"
        :presets="['slate', 'red', 'orange', 'amber', 'green', 'teal', 'blue', 'purple']"
        :spectrum="false"
      />
    </div>
    <div class="flex flex-col gap-1.5">
      <UiLabel for="option-clearable">Clearable</UiLabel>
      <UiColorInput id="option-clearable" v-model="clearable" show-clear />
    </div>
    <div class="flex flex-col gap-1.5">
      <UiLabel for="option-invalid">Destructive</UiLabel>
      <UiColorInput id="option-invalid" v-model="invalid" variant="destructive" />
    </div>
    <div class="flex flex-col gap-1.5">
      <UiLabel for="option-disabled">Disabled</UiLabel>
      <UiColorInput id="option-disabled" model-value="#a855f7" disabled />
    </div>
  </div>
</template>
