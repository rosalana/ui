<script setup lang="ts">
import { ref } from "vue";
import { UiDateInput, UiLabel } from "@rosalana/ui";

const meeting = ref<string | null>("2026-11-21T14:30");
</script>

<template>
  <div class="grid w-full max-w-xl gap-4 sm:grid-cols-2">
    <div class="flex flex-col gap-2">
      <UiLabel for="meeting-cs">Začátek schůzky</UiLabel>
      <UiDateInput id="meeting-cs" v-model="meeting" time locale="cs-CZ" />
    </div>
    <div class="flex flex-col gap-2">
      <UiLabel for="meeting-us">Meeting starts</UiLabel>
      <UiDateInput id="meeting-us" v-model="meeting" time locale="en-US" />
    </div>
  </div>
</template>
