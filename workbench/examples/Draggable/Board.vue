<script setup lang="ts">
import { ref } from "vue";
import { UiBadge, UiDraggable, UiDraggableItem } from "@rosalana/ui";

const columns = ref([
  {
    name: "To do",
    tasks: [
      { id: 1, title: "Review the Q3 report" },
      { id: 2, title: "Update billing details, plans and the tax settings" },
      { id: 3, title: "Prepare the client demo" },
    ],
  },
  {
    name: "In progress",
    tasks: [{ id: 4, title: "Send March invoices" }],
  },
  { name: "Done", tasks: [] },
]);
</script>

<template>
  <div class="grid w-full gap-4 sm:grid-cols-3">
    <div v-for="column in columns" :key="column.name" class="flex flex-col rounded-2xl border p-3">
      <div class="mb-3 flex items-center justify-between px-1 text-sm font-medium">
        {{ column.name }}
        <UiBadge variant="secondary">{{ column.tasks.length }}</UiBadge>
      </div>

      <UiDraggable
        v-model="column.tasks"
        group="tasks"
        class="flex min-h-24 flex-1 flex-col gap-2 rounded-xl transition-colors data-[drag=over]:bg-muted/50"
      >
        <UiDraggableItem
          v-for="task in column.tasks"
          :key="task.id"
          :value="task"
          class="rounded-xl border bg-background px-3 py-2.5 text-sm data-[drag=overlay]:rotate-2"
        >
          {{ task.title }}
        </UiDraggableItem>
      </UiDraggable>
    </div>
  </div>
</template>
