<script setup lang="ts">
import {
  UiAccordion,
  UiAccordionContent,
  UiAccordionItem,
  UiAccordionTrigger,
} from "@rosalana/ui";
</script>

<template>
  <UiAccordion type="single" collapsible class="w-full max-w-md">
    <UiAccordionItem value="basic">
      <UiAccordionTrigger>Basic plan</UiAccordionTrigger>
      <UiAccordionContent>Three projects and up to 5 members.</UiAccordionContent>
    </UiAccordionItem>
    <UiAccordionItem value="pro" disabled>
      <UiAccordionTrigger>Pro plan (coming soon)</UiAccordionTrigger>
      <UiAccordionContent>Unlimited projects and advanced reports.</UiAccordionContent>
    </UiAccordionItem>
  </UiAccordion>
</template>
