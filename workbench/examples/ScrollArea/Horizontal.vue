<script setup lang="ts">
import { UiScrollArea } from "@rosalana/ui";

const stages = ["Backlog", "To do", "In progress", "Review", "Testing", "Done"];
</script>

<template>
  <UiScrollArea type="none" class="w-full max-w-sm rounded-xl border">
    <div class="flex w-max gap-3 p-4">
      <div
        v-for="stage in stages"
        :key="stage"
        class="w-36 shrink-0 rounded-xl border px-4 py-6 text-sm font-medium"
      >
        {{ stage }}
      </div>
    </div>
  </UiScrollArea>
</template>
