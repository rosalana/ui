<script setup lang="ts">
import { ref } from "vue";
import { UiProgress } from "@rosalana/ui";

// null until the task can tell how far it is
const progress = ref<number | null>(null);
</script>

<template>
  <UiProgress :model-value="progress" aria-label="Generating the bracket" />
</template>
