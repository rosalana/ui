<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from "vue";
import { UiButton, UiProgress, usePredictedProgress } from "@rosalana/ui";

// The real progress of a server job, polled every couple of seconds
const progress = ref<number | null>(null);
const predicted = usePredictedProgress(progress);
const percent = computed(() => Math.floor(predicted.value ?? 0));
let timer: ReturnType<typeof setTimeout> | undefined;

// Simulated job: uneven steps at uneven times
function poll() {
  progress.value = Math.min(100, (progress.value ?? 0) + 10 + Math.round(Math.random() * 15));
  if (progress.value < 100) timer = setTimeout(poll, 1500 + Math.random() * 1500);
}

function start() {
  clearTimeout(timer);
  progress.value = 0;
  timer = setTimeout(poll, 2000);
}

onMounted(start);
onBeforeUnmount(() => clearTimeout(timer));
</script>

<template>
  <div class="flex w-full max-w-sm flex-col gap-2 rounded-2xl border border-border p-4">
    <div class="flex items-center justify-between text-sm">
      <span class="font-medium">Exporting the annual report</span>
      <span class="text-theme tabular-nums">{{ percent }}%</span>
    </div>
    <!-- The bar predicts on its own, the number above follows the same prediction -->
    <UiProgress :model-value="progress" predict active aria-label="Exporting the annual report" />
    <UiButton size="sm" variant="outline" class="mt-2 self-start" @click="start">Export again</UiButton>
  </div>
</template>
