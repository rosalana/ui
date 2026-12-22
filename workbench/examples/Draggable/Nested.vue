<script setup lang="ts">
import { ref } from "vue";
import { UiDraggable, UiDraggableHandle, UiDraggableItem } from "@rosalana/ui";

const sections = ref([
  {
    id: "general",
    title: "General",
    pages: [
      { id: 1, title: "Overview" },
      { id: 2, title: "Projects" },
    ],
  },
  {
    id: "account",
    title: "Account",
    pages: [
      { id: 3, title: "Members" },
      { id: 4, title: "Billing" },
    ],
  },
]);
</script>

<template>
  <UiDraggable v-model="sections" class="flex w-full max-w-sm flex-col gap-3">
    <UiDraggableItem
      v-for="section in sections"
      :key="section.id"
      :value="section"
      class="rounded-2xl border bg-background p-3"
    >
      <div class="mb-2 flex items-center gap-2 text-sm font-medium">
        <UiDraggableHandle class="size-6" />
        {{ section.title }}
      </div>

      <UiDraggable v-model="section.pages" group="pages" class="flex min-h-10 flex-col gap-2">
        <UiDraggableItem
          v-for="page in section.pages"
          :key="page.id"
          :value="page"
          class="rounded-xl border bg-background px-3 py-2 text-sm"
        >
          {{ page.title }}
        </UiDraggableItem>
      </UiDraggable>
    </UiDraggableItem>
  </UiDraggable>
</template>
