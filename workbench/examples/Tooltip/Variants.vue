<script setup lang="ts">
import {
  UiBadge,
  UiTooltip,
  UiTooltipContent,
  UiTooltipTrigger,
} from "@rosalana/ui";

const hints = [
  { variant: "default", label: "Scheduled", text: "Sends on Monday at 9:00." },
  { variant: "info", label: "Syncing", text: "Changes sync every 5 minutes." },
  { variant: "success", label: "Paid", text: "All 12 invoices are paid." },
  { variant: "warning", label: "Pending", text: "2 invitations have not been accepted yet." },
  { variant: "destructive", label: "Failed", text: "The last payment was declined." },
] as const;
</script>

<template>
  <div class="flex flex-wrap justify-center gap-3">
    <UiTooltip v-for="hint in hints" :key="hint.variant">
      <UiTooltipTrigger as-child>
        <UiBadge :tabindex="0" variant="outline">{{ hint.label }}</UiBadge>
      </UiTooltipTrigger>
      <UiTooltipContent :variant="hint.variant">{{ hint.text }}</UiTooltipContent>
    </UiTooltip>
  </div>
</template>
