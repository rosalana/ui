<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from "vue";
import { UiButton, UiLabel, UiProgress } from "@rosalana/ui";

const actions = ["Generating matches", "Sending invitations", "Publishing the schedule"];

// What the server reports on every poll: the action it is on and that action's progress
const action = ref(1);
const progress = ref(0);
let timer: ReturnType<typeof setTimeout> | undefined;

// Simulated job: coarse updates, and an action often ends between two polls
function poll() {
  const next = progress.value + 15 + Math.round(Math.random() * 25);
  if (next < 100) progress.value = next;
  else if (action.value < actions.length) {
    action.value++;
    progress.value = Math.round(Math.random() * 15);
  } else {
    progress.value = 100;
    return;
  }
  timer = setTimeout(poll, 1000 + Math.random() * 800);
}

function start() {
  clearTimeout(timer);
  action.value = 1;
  progress.value = 0;
  timer = setTimeout(poll, 1000);
}

onMounted(start);
onBeforeUnmount(() => clearTimeout(timer));
</script>

<template>
  <div class="flex w-full max-w-sm flex-col gap-5">
    <p class="text-sm font-medium">
      {{ actions[action - 1] }} <span class="text-theme">({{ action }}/{{ actions.length }})</span>
    </p>
    <div class="flex flex-col gap-2">
      <UiLabel>One bar per action</UiLabel>
      <UiProgress :model-value="progress" :step="action" predict active aria-label="Preparing the tournament" />
    </div>
    <div class="flex flex-col gap-2">
      <UiLabel>All actions in one bar</UiLabel>
      <UiProgress
        :model-value="progress"
        :step="action"
        :steps="actions.length"
        predict
        active
        aria-label="Preparing the tournament"
      />
    </div>
    <div class="flex items-center justify-between text-sm text-theme">
      <span class="tabular-nums">Server says {{ action }}/{{ actions.length }}, {{ progress }}%</span>
      <UiButton size="sm" variant="outline" @click="start">Run again</UiButton>
    </div>
  </div>
</template>
