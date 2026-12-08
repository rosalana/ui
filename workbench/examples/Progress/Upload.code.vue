<script setup lang="ts">
import { ref } from "vue";
import { UiProgress } from "@rosalana/ui";

const progress = ref(0); // from the request's upload progress
</script>

<template>
  <UiProgress
    :model-value="progress"
    :active="progress < 100"
    :variant="progress === 100 ? 'success' : 'default'"
    aria-label="Uploading spring-cup-roster.csv"
  />
</template>
