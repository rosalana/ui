<script setup lang="ts">
import { ref } from "vue";
import { UiDurationInput, UiLabel } from "@rosalana/ui";

const duration = ref<number | null>(95445);
</script>

<template>
  <div class="grid w-full max-w-xl gap-4 sm:grid-cols-2">
    <div class="flex flex-col gap-1.5">
      <UiLabel for="duration-all">Everything it needs</UiLabel>
      <UiDurationInput id="duration-all" v-model="duration" />
    </div>
    <div class="flex flex-col gap-1.5">
      <UiLabel for="duration-days">Without days</UiLabel>
      <UiDurationInput id="duration-days" v-model="duration" :days="false" />
    </div>
    <div class="flex flex-col gap-1.5">
      <UiLabel for="duration-hours">Without days and hours</UiLabel>
      <UiDurationInput id="duration-hours" v-model="duration" :days="false" :hours="false" />
    </div>
    <div class="flex flex-col gap-1.5">
      <UiLabel for="duration-seconds">Without seconds</UiLabel>
      <UiDurationInput id="duration-seconds" v-model="duration" :seconds="false" />
    </div>
  </div>
</template>
