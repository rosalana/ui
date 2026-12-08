<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from "vue";
import { UiButton, UiLabel, UiProgress } from "@rosalana/ui";

// The real progress of a server job, polled every couple of seconds
const progress = ref(0);
let timer: ReturnType<typeof setTimeout> | undefined;

// Simulated job: uneven steps at uneven times, like a real export
function poll() {
  progress.value = Math.min(100, progress.value + 8 + Math.round(Math.random() * 14));
  if (progress.value < 100) timer = setTimeout(poll, 1400 + Math.random() * 1600);
}

function start() {
  clearTimeout(timer);
  progress.value = 0;
  timer = setTimeout(poll, 1800);
}

onMounted(start);
onBeforeUnmount(() => clearTimeout(timer));
</script>

<template>
  <div class="flex w-full max-w-sm flex-col gap-5">
    <div class="flex flex-col gap-2">
      <UiLabel>Raw updates</UiLabel>
      <UiProgress :model-value="progress" aria-label="Export without prediction" />
    </div>
    <div class="flex flex-col gap-2">
      <UiLabel>With predict</UiLabel>
      <UiProgress :model-value="progress" predict active aria-label="Export with prediction" />
    </div>
    <div class="flex items-center justify-between text-sm text-theme">
      <span class="tabular-nums">Server says {{ progress }}%</span>
      <UiButton size="sm" variant="outline" @click="start">Export again</UiButton>
    </div>
  </div>
</template>
