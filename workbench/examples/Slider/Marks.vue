<script setup lang="ts">
import { ref } from "vue";
import { UiLabel, UiSlider } from "@rosalana/ui";

const reminders = ref([3]);
const priority = ref([50]);
const seats = ref([8]);
</script>

<template>
  <div class="flex w-full max-w-sm flex-col gap-8">
    <div class="flex flex-col gap-3">
      <UiLabel>Reminders per week</UiLabel>
      <!-- true puts a mark on every step -->
      <UiSlider v-model="reminders" :min="1" :max="7" :step="1" marks mark-labels />
    </div>
    <div class="flex flex-col gap-3">
      <UiLabel>Priority</UiLabel>
      <!-- an array places marks by hand, an item with a label also gets text under the track -->
      <UiSlider
        v-model="priority"
        :step="25"
        :marks="[
          { value: 0, label: 'Low' },
          25,
          { value: 50, label: 'Normal' },
          75,
          { value: 100, label: 'Urgent' },
        ]"
      />
    </div>
    <div class="flex flex-col gap-3">
      <UiLabel>Seats</UiLabel>
      <!-- a number is the distance between marks, starting from min -->
      <UiSlider v-model="seats" :min="2" :max="32" :step="2" :marks="10" mark-labels />
    </div>
  </div>
</template>
