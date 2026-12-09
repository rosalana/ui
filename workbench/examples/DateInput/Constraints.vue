<script setup lang="ts">
import { ref } from "vue";
import type { DateValue } from "@internationalized/date";
import { UiDateInput, UiLabel } from "@rosalana/ui";

const onboarding = ref<string | null>(null);
const due = ref<string | null>("2026-12-24");

// No onboarding on weekends
const isWeekend = (date: DateValue) => [0, 6].includes(date.toDate("UTC").getUTCDay());
</script>

<template>
  <div class="flex w-full max-w-xs flex-col gap-5">
    <div class="flex flex-col gap-2">
      <UiLabel for="onboarding">Onboarding day</UiLabel>
      <UiDateInput
        id="onboarding"
        v-model="onboarding"
        min="2026-11-02"
        max="2026-12-18"
        :is-date-unavailable="isWeekend"
      />
      <p class="text-xs text-theme">Weekdays from 2 November to 18 December.</p>
    </div>
    <div class="flex flex-col gap-2">
      <UiLabel for="due">Invoice due date</UiLabel>
      <UiDateInput id="due" v-model="due" variant="destructive" max="2026-12-18" />
      <p class="text-xs text-destructive">Invoices are due by 18 December at the latest.</p>
    </div>
  </div>
</template>
