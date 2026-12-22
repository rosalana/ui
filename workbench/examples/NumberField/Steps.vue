<script setup lang="ts">
import { ref } from "vue";
import { UiLabel, UiNumberField } from "@rosalana/ui";

const teams = ref(8);

// The size of the step, not the new number: 8 goes up by 8 and down by 4
const double = (value: number, direction: 1 | -1) => (direction === 1 ? value : value / 2);
</script>

<template>
  <div class="flex w-full max-w-48 flex-col gap-1.5">
    <UiLabel for="bracket-teams">Teams in the bracket</UiLabel>
    <UiNumberField
      id="bracket-teams"
      v-model="teams"
      :min="2"
      :max="64"
      :step="double"
      :editable="false"
    />
    <p class="text-xs text-theme">From 2 to 64, always a power of two.</p>
  </div>
</template>
