<script setup lang="ts">
import { ref } from "vue";
import { UiDateInput, UiLabel } from "@rosalana/ui";

const trialEnds = ref<string | null>("2026-11-02");
const meeting = ref<string | null>("2026-11-21T14:30");
const reminder = ref<string | null>("13:45");
const backup = ref<string | null>("03:12:30");
</script>

<template>
  <div class="grid w-full max-w-xl gap-4 sm:grid-cols-2">
    <div class="flex flex-col gap-2">
      <UiLabel for="trial">Trial ends</UiLabel>
      <UiDateInput id="trial" v-model="trialEnds" />
    </div>
    <div class="flex flex-col gap-2">
      <UiLabel for="meeting">Meeting starts</UiLabel>
      <UiDateInput id="meeting" v-model="meeting" time />
    </div>
    <div class="flex flex-col gap-2">
      <UiLabel for="reminder">Daily reminder</UiLabel>
      <UiDateInput id="reminder" v-model="reminder" :date="false" time />
    </div>
    <div class="flex flex-col gap-2">
      <UiLabel for="backup">Last backup at</UiLabel>
      <UiDateInput id="backup" v-model="backup" :date="false" time seconds />
    </div>
  </div>
</template>
