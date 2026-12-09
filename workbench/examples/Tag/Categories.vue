<script setup lang="ts">
import { UiCard, UiCardContent, UiCardDescription, UiCardHeader, UiCardTitle, UiTag } from "@rosalana/ui";
</script>

<template>
  <UiCard class="w-full max-w-md">
    <UiCardHeader>
      <UiCardTitle>Website redesign</UiCardTitle>
      <UiCardDescription>Client project, 6 members.</UiCardDescription>
    </UiCardHeader>
    <UiCardContent class="flex flex-wrap gap-2">
      <UiTag color="emerald" icon="lucide:palette">Design</UiTag>
      <UiTag color="sky" icon="lucide:map-pin">Prague</UiTag>
      <UiTag color="violet" icon="lucide:users">Shared</UiTag>
      <UiTag color="amber" icon="lucide:calendar">March</UiTag>
    </UiCardContent>
  </UiCard>
</template>
