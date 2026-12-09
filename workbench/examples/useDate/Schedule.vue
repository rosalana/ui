<script setup lang="ts">
import { UiBadge, useDate } from "@rosalana/ui";

const date = useDate();

// Moments come from the server in UTC.
const meetings = [
  { id: 1, name: "Sprint planning", starts_at: "2026-12-12T09:00:00Z" },
  { id: 2, name: "Design review", starts_at: "2026-12-12T13:30:00Z" },
  { id: 3, name: "Quarterly report call", starts_at: "2026-12-13T15:00:00Z" },
];
</script>

<template>
  <ul class="w-full max-w-md divide-y divide-border rounded-xl border">
    <li v-for="meeting in meetings" :key="meeting.id" class="flex items-center gap-3 px-4 py-3">
      <div class="flex-1">
        <p class="text-sm font-medium">{{ meeting.name }}</p>
        <p class="text-xs text-theme">
          {{ date.format(meeting.starts_at, { dateStyle: "medium", timeStyle: "short" }) }}
        </p>
      </div>
      <!-- Empty on the server: now is known only in the browser -->
      <UiBadge v-if="date.now.value" size="sm" variant="outline">
        {{ date.diffForHumans(meeting.starts_at) }}
      </UiBadge>
    </li>
  </ul>
</template>
