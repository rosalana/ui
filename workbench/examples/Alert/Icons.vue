<script setup lang="ts">
import { UiAlert, UiAlertDescription, UiAlertTitle } from "@rosalana/ui";
</script>

<template>
  <div class="flex w-full max-w-xl flex-col gap-3">
    <UiAlert variant="info" icon="lucide:calendar-clock">
      <UiAlertTitle variant="mono">Reminder</UiAlertTitle>
      <UiAlertDescription>The weekly sync starts in 15 minutes.</UiAlertDescription>
    </UiAlert>
    <UiAlert variant="success" icon="lucide:file-check">
      <UiAlertTitle variant="mono">Export</UiAlertTitle>
      <UiAlertDescription>Your monthly report is ready to download.</UiAlertDescription>
    </UiAlert>
    <UiAlert variant="outline">
      <UiAlertDescription>An alert without a title works for a single sentence.</UiAlertDescription>
    </UiAlert>
  </div>
</template>
