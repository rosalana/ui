<script setup lang="ts">
import {
  UiAccordion,
  UiAccordionContent,
  UiAccordionItem,
  UiAccordionTrigger,
} from "@rosalana/ui";
</script>

<template>
  <UiAccordion type="single" collapsible default-value="members" class="w-full max-w-md">
    <UiAccordionItem value="members">
      <UiAccordionTrigger>How many members can a workspace have?</UiAccordionTrigger>
      <UiAccordionContent>
        Up to 12 members on the Basic plan, unlimited on Pro. Admins can invite
        colleagues by link.
      </UiAccordionContent>
    </UiAccordionItem>
    <UiAccordionItem value="plan">
      <UiAccordionTrigger>Can I change my plan later?</UiAccordionTrigger>
      <UiAccordionContent>
        The owner can switch plans at any time. The price difference is settled
        on the next invoice.
      </UiAccordionContent>
    </UiAccordionItem>
    <UiAccordionItem value="refund">
      <UiAccordionTrigger>What if I cancel my subscription?</UiAccordionTrigger>
      <UiAccordionContent>
        You get a full refund when you cancel within 14 days of the first
        payment.
      </UiAccordionContent>
    </UiAccordionItem>
  </UiAccordion>
</template>
