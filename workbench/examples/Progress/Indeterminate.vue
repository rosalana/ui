<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from "vue";
import { UiButton, UiProgress } from "@rosalana/ui";

// null while the server doesn't know how long the task takes yet
const progress = ref<number | null>(null);
let timer: ReturnType<typeof setInterval> | undefined;
let delay: ReturnType<typeof setTimeout> | undefined;

function stop() {
  clearTimeout(delay);
  clearInterval(timer);
}

// Simulated job: a while of preparing, then measurable progress
function start() {
  stop();
  progress.value = null;
  delay = setTimeout(() => {
    progress.value = 0;
    timer = setInterval(() => {
      progress.value = Math.min(100, (progress.value ?? 0) + 5);
      if (progress.value === 100) clearInterval(timer);
    }, 200);
  }, 6000);
}

onMounted(start);
onBeforeUnmount(stop);
</script>

<template>
  <div class="flex w-full max-w-sm flex-col gap-3">
    <p class="text-sm font-medium">
      {{ progress === null ? "Preparing the bracket..." : progress < 100 ? "Generating matches..." : "Bracket ready" }}
    </p>
    <UiProgress :model-value="progress" aria-label="Generating the bracket" />
    <UiButton size="sm" variant="outline" class="self-start" @click="start">Generate again</UiButton>
  </div>
</template>
