<script setup lang="ts">
import { ref } from "vue";
import { UiButton, UiDurationInput, UiLabel } from "@rosalana/ui";

const length = ref<number | null>(null);

const additions = [
  { label: "30 sec", seconds: 30 },
  { label: "15 min", seconds: 900 },
  { label: "2 hr", seconds: 7200 },
  { label: "1 day", seconds: 86400 },
];
</script>

<template>
  <div class="flex w-full max-w-sm flex-col gap-1.5">
    <UiLabel for="task-length">Length of the task</UiLabel>
    <UiDurationInput id="task-length" v-model="length" />
    <div class="flex items-center gap-1.5 pt-1">
      <UiButton
        v-for="addition in additions"
        :key="addition.label"
        variant="outline"
        size="xs"
        @click="length = (length ?? 0) + addition.seconds"
      >
        + {{ addition.label }}
      </UiButton>
      <UiButton variant="ghost" size="xs" class="ml-auto" :disabled="length === null" @click="length = null">
        Clear
      </UiButton>
    </div>
    <p class="text-xs text-theme">{{ length === null ? "null" : `${length} seconds` }}</p>
  </div>
</template>
