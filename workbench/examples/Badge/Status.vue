<script setup lang="ts">
import { UiBadge, UiCard, UiCardContent } from "@rosalana/ui";

const meetings = [
  { title: "Weekly sync", status: "Live", variant: "destructive", icon: "lucide:radio" },
  { title: "Design review", status: "Today 18:00", variant: "info", icon: "lucide:clock" },
  { title: "Quarterly planning", status: "Finished", variant: "success", icon: "lucide:check" },
] as const;
</script>

<template>
  <UiCard class="w-full max-w-md">
    <UiCardContent class="flex flex-col divide-y divide-border p-0">
      <div v-for="meeting in meetings" :key="meeting.title" class="flex items-center justify-between gap-3 px-5 py-3 text-sm">
        <span class="font-medium">{{ meeting.title }}</span>
        <UiBadge :variant="meeting.variant" :icon="meeting.icon" size="sm">{{ meeting.status }}</UiBadge>
      </div>
    </UiCardContent>
  </UiCard>
</template>
