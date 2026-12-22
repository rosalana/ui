<script setup lang="ts">
import { ref } from "vue";
import { UiDraggable, UiDraggableItem, UiIcon } from "@rosalana/ui";

const shortcuts = ref([
  { id: 1, title: "Projects", icon: "lucide:folder" },
  { id: 2, title: "Members", icon: "lucide:users" },
  { id: 3, title: "Reports", icon: "lucide:chart-pie" },
  { id: 4, title: "Billing", icon: "lucide:credit-card" },
  { id: 5, title: "Calendar", icon: "lucide:calendar" },
  { id: 6, title: "Settings", icon: "lucide:settings" },
]);
</script>

<template>
  <UiDraggable v-model="shortcuts" class="grid w-full max-w-md grid-cols-3 gap-3">
    <UiDraggableItem
      v-for="shortcut in shortcuts"
      :key="shortcut.id"
      :value="shortcut"
      class="flex h-24 flex-col items-center justify-center gap-2 rounded-2xl border bg-background text-sm font-medium"
    >
      <UiIcon :name="shortcut.icon" class="size-5 text-theme" />
      {{ shortcut.title }}
    </UiDraggableItem>
  </UiDraggable>
</template>
