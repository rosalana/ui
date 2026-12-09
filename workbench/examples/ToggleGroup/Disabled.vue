<script setup lang="ts">
import { UiToggleGroup, UiToggleGroupItem } from "@rosalana/ui";
</script>

<template>
  <div class="flex flex-col items-center gap-4">
    <UiToggleGroup type="single" variant="outline" default-value="private" disabled>
      <UiToggleGroupItem value="private">Private</UiToggleGroupItem>
      <UiToggleGroupItem value="shared">Shared</UiToggleGroupItem>
    </UiToggleGroup>

    <UiToggleGroup type="single" variant="outline" default-value="monthly">
      <UiToggleGroupItem value="monthly">Monthly</UiToggleGroupItem>
      <UiToggleGroupItem value="quarterly" disabled>Quarterly</UiToggleGroupItem>
      <UiToggleGroupItem value="yearly">Yearly</UiToggleGroupItem>
    </UiToggleGroup>
  </div>
</template>
