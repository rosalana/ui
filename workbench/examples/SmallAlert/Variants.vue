<script setup lang="ts">
import { UiSmallAlert } from "@rosalana/ui";
</script>

<template>
  <div class="flex w-full max-w-sm flex-col gap-2">
    <UiSmallAlert>Your profile is visible to your colleagues.</UiSmallAlert>
    <UiSmallAlert variant="info">Invitations expire after 7 days.</UiSmallAlert>
    <UiSmallAlert variant="success">Workspace name is available.</UiSmallAlert>
    <UiSmallAlert variant="warning">Only 2 seats left on your plan.</UiSmallAlert>
    <UiSmallAlert variant="destructive">This name is already taken.</UiSmallAlert>
    <UiSmallAlert variant="outline" icon="lucide:lightbulb">Tip: use a short, memorable name.</UiSmallAlert>
  </div>
</template>
