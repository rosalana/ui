<script setup lang="ts">
import { ref } from "vue";
import {
  UiLabel,
  UiNumberField,
  UiNumberFieldDecrement,
  UiNumberFieldIncrement,
  UiNumberFieldInput,
} from "@rosalana/ui";

const seats = ref(5);
const storage = ref(16);
const guests = ref(2);
</script>

<template>
  <div class="grid w-full max-w-xl gap-4 sm:grid-cols-3">
    <div class="flex flex-col gap-1.5">
      <UiLabel for="seats-disabled">Disabled</UiLabel>
      <UiNumberField id="seats-disabled" v-model="seats" disabled />
    </div>
    <div class="flex flex-col gap-1.5">
      <UiLabel for="storage-readonly">Read-only</UiLabel>
      <UiNumberField id="storage-readonly" v-model="storage" readonly />
    </div>
    <div class="flex flex-col gap-1.5">
      <UiLabel for="guests">Custom controls</UiLabel>
      <!-- animated off keeps the digits plain, the icons of the buttons are props -->
      <UiNumberField v-model="guests" :min="0" :max="10" :animated="false">
        <UiNumberFieldDecrement icon="lucide:user-minus" />
        <UiNumberFieldInput id="guests" />
        <UiNumberFieldIncrement icon="lucide:user-plus" />
      </UiNumberField>
    </div>
  </div>
</template>
