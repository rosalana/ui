<script setup lang="ts">
import { ref } from "vue";
import { UiProgress, usePredictedProgress } from "@rosalana/ui";

const progress = ref(0); // polled from the server every few seconds
const predicted = usePredictedProgress(progress);
</script>

<template>
  <span>{{ Math.floor(predicted ?? 0) }}%</span>
  <UiProgress :model-value="progress" predict aria-label="Exporting the annual report" />
</template>
