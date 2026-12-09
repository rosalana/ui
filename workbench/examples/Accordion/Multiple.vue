<script setup lang="ts">
import { ref } from "vue";
import {
  UiAccordion,
  UiAccordionContent,
  UiAccordionItem,
  UiAccordionTrigger,
  UiButton,
} from "@rosalana/ui";

const open = ref<string[]>(["projects"]);
const all = ["projects", "billing", "security"];
</script>

<template>
  <div class="w-full max-w-md space-y-3">
    <UiAccordion v-model="open" type="multiple">
      <UiAccordionItem value="projects">
        <UiAccordionTrigger>Projects</UiAccordionTrigger>
        <UiAccordionContent>
          A project groups documents, tasks and files. Invite colleagues to work on it together.
        </UiAccordionContent>
      </UiAccordionItem>
      <UiAccordionItem value="billing">
        <UiAccordionTrigger>Billing</UiAccordionTrigger>
        <UiAccordionContent>
          Invoices are sent on the first day of each month and can be downloaded in Settings.
        </UiAccordionContent>
      </UiAccordionItem>
      <UiAccordionItem value="security">
        <UiAccordionTrigger>Security</UiAccordionTrigger>
        <UiAccordionContent>
          Every member can turn on two-factor authentication, and admins can require it.
        </UiAccordionContent>
      </UiAccordionItem>
    </UiAccordion>

    <UiButton
      variant="outline"
      size="sm"
      @click="open = open.length === all.length ? [] : [...all]"
    >
      {{ open.length === all.length ? "Collapse all" : "Expand all" }}
    </UiButton>
  </div>
</template>
