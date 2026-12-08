<script setup lang="ts">
import { ref } from "vue";
import { UiProgress } from "@rosalana/ui";

const progress = ref(0); // polled from the server every few seconds
</script>

<template>
  <!-- Moves in jumps, exactly as the updates come -->
  <UiProgress :model-value="progress" aria-label="Export" />

  <!-- Keeps moving between the updates -->
  <UiProgress :model-value="progress" predict active aria-label="Export" />
</template>
