<script setup lang="ts">
import { ref } from "vue";
import { UiLabel, UiNumberField } from "@rosalana/ui";

const price = ref(250);
const discount = ref(0.15);
const storage = ref(12.5);
</script>

<template>
  <div class="grid w-full max-w-xl gap-4 sm:grid-cols-3">
    <div class="flex flex-col gap-1.5">
      <UiLabel for="monthly-price">Monthly price</UiLabel>
      <UiNumberField
        id="monthly-price"
        v-model="price"
        :min="0"
        :step="50"
        :format-options="{ style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }"
      />
    </div>
    <div class="flex flex-col gap-1.5">
      <UiLabel for="annual-discount">Annual discount</UiLabel>
      <UiNumberField
        id="annual-discount"
        v-model="discount"
        :min="0"
        :max="1"
        :step="0.05"
        :format-options="{ style: 'percent' }"
      />
    </div>
    <div class="flex flex-col gap-1.5">
      <UiLabel for="storage-limit">Storage limit</UiLabel>
      <UiNumberField
        id="storage-limit"
        v-model="storage"
        :min="0"
        :step="0.5"
        :format-options="{ style: 'unit', unit: 'gigabyte' }"
      />
    </div>
  </div>
</template>
