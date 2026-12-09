<script setup lang="ts">
import {
  UiButton,
  UiCard,
  UiCardContent,
  UiCardDescription,
  UiCardFooter,
  UiCardHeader,
  UiCardTitle,
} from "@rosalana/ui";
</script>

<template>
  <UiCard class="w-full max-w-sm">
    <UiCardHeader>
      <UiCardTitle>Quarterly review</UiCardTitle>
      <UiCardDescription>Thursday 12 April at 10:00 in Meeting room 2.</UiCardDescription>
    </UiCardHeader>
    <UiCardContent class="text-sm">
      16 colleagues have accepted. The agenda and slides are attached to the invite.
    </UiCardContent>
    <UiCardFooter class="justify-between gap-2">
      <UiButton variant="ghost">Details</UiButton>
      <UiButton>Join</UiButton>
    </UiCardFooter>
  </UiCard>
</template>
