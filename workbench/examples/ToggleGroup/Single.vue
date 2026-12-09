<script setup lang="ts">
import { computed, ref } from "vue";
import { UiToggleGroup, UiToggleGroupItem } from "@rosalana/ui";

const status = ref("open");

const tasks = [
  { title: "Review the Q3 report", status: "open" },
  { title: "Update billing details", status: "open" },
  { title: "Prepare the client demo", status: "scheduled" },
  { title: "Send March invoices", status: "done" },
];

const visible = computed(() =>
  tasks.filter((task) => task.status === status.value),
);
</script>

<template>
  <div class="flex w-full max-w-sm flex-col items-center gap-4">
    <UiToggleGroup v-model="status" type="single" variant="outline" size="sm">
      <UiToggleGroupItem value="open">Open</UiToggleGroupItem>
      <UiToggleGroupItem value="scheduled">Scheduled</UiToggleGroupItem>
      <UiToggleGroupItem value="done">Done</UiToggleGroupItem>
    </UiToggleGroup>

    <ul class="flex w-full flex-col gap-2">
      <li v-for="task in visible" :key="task.title" class="rounded-xl border px-4 py-2 text-sm">
        {{ task.title }}
      </li>
    </ul>
  </div>
</template>
