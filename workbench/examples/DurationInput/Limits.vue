<script setup lang="ts">
import { ref } from "vue";
import { UiDurationInput, UiLabel } from "@rosalana/ui";

const pause = ref<number | null>(90);
</script>

<template>
  <div class="flex w-full max-w-52 flex-col gap-1.5">
    <UiLabel for="pause-length">Pause between sets</UiLabel>
    <UiDurationInput id="pause-length" v-model="pause" :min="30" :max="300" :step="30" />
    <p class="text-xs text-theme">From 30 seconds to 5 minutes, 30 seconds at a time.</p>
  </div>
</template>
