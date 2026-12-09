<script setup lang="ts">
import { ref } from "vue";
import { UiCombobox, UiLabel, type ComboboxItems } from "@rosalana/ui";

const templates: ComboboxItems = [
  {
    heading: "Billing",
    items: [
      { value: "invoice", label: "Invoice", icon: "lucide:receipt", shortcut: "I" },
      { value: "quote", label: "Quote", icon: "lucide:file-text" },
    ],
  },
  {
    heading: "Meetings",
    items: [
      { value: "agenda", label: "Agenda", icon: "lucide:calendar", shortcut: "A" },
      { value: "notes", label: "Meeting notes", icon: "lucide:notebook-pen" },
      { value: "retro", label: "Retrospective", icon: "lucide:refresh-cw" },
    ],
  },
];

const template = ref<string>();
</script>

<template>
  <div class="flex w-full max-w-xs flex-col gap-1.5">
    <UiLabel for="document-template">Template</UiLabel>
    <UiCombobox
      id="document-template"
      v-model="template"
      :items="templates"
      icon="lucide:search"
      placeholder="Find a template..."
    />
  </div>
</template>
