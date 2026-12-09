<script setup lang="ts">
import { ref } from "vue";
import { UiLabel, UiNumberField } from "@rosalana/ui";

const members = ref(4);
</script>

<template>
  <div class="flex w-full max-w-[12rem] flex-col gap-1.5">
    <UiLabel for="project-members">Members per project</UiLabel>
    <UiNumberField id="project-members" v-model="members" :min="2" :max="8" />
    <p class="text-xs text-theme">From 2 to 8 members. Use the buttons, arrow keys or the wheel.</p>
  </div>
</template>
