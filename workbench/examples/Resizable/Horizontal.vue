<script setup lang="ts">
import { ref } from "vue";
import { UiResizableHandle, UiResizablePanel, UiResizablePanelGroup } from "@rosalana/ui";

const messages = [
  { from: "Jana Nováková", subject: "Pricing page review", text: "I left a few comments on the new pricing table." },
  { from: "Petr Svoboda", subject: "Onboarding emails", text: "The second email goes out too early, can we wait a day?" },
  { from: "Eva Dvořáková", subject: "Q1 report", text: "The report is ready, the numbers look great." },
];
const open = ref(messages[0]);
</script>

<template>
  <!-- The group fills its parent, so the parent sets the size -->
  <div class="h-72 w-full overflow-hidden rounded-xl border bg-background">
    <UiResizablePanelGroup direction="horizontal">
      <UiResizablePanel :default-size="35" :min-size="25" :max-size="50">
        <ul class="grid gap-0.5 p-2">
          <li v-for="message in messages" :key="message.subject">
            <button
              class="w-full rounded-lg px-3 py-2 text-left text-sm transition-colors hover:bg-muted"
              :class="open === message && 'bg-muted'"
              @click="open = message"
            >
              <p class="truncate font-medium">{{ message.from }}</p>
              <p class="truncate text-theme">{{ message.subject }}</p>
            </button>
          </li>
        </ul>
      </UiResizablePanel>
      <UiResizableHandle with-handle />
      <UiResizablePanel :default-size="65" :min-size="40">
        <div class="space-y-2 p-5 text-sm">
          <p class="text-base font-semibold">{{ open.subject }}</p>
          <p class="text-theme">From {{ open.from }}</p>
          <p>{{ open.text }}</p>
        </div>
      </UiResizablePanel>
    </UiResizablePanelGroup>
  </div>
</template>
