<script setup lang="ts">
import { ref } from "vue";
import { UiProgress } from "@rosalana/ui";

// Polled from the server: the action it is on (from 1) and that action's progress
const action = ref(1);
const progress = ref(0);
</script>

<template>
  <!-- Finishes each action, then starts over for the next one -->
  <UiProgress :model-value="progress" :step="action" predict />

  <!-- One piece of the track per action -->
  <UiProgress :model-value="progress" :step="action" :steps="3" predict />
</template>
