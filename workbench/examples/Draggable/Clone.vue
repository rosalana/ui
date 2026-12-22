<script setup lang="ts">
import { ref } from "vue";
import { UiButton, UiDraggable, UiDraggableItem, UiIcon } from "@rosalana/ui";

type Widget = { id: number; title: string; icon: string };

const palette = ref<Widget[]>([
  { id: 1, title: "Revenue", icon: "lucide:chart-line" },
  { id: 2, title: "New members", icon: "lucide:users" },
  { id: 3, title: "Open tasks", icon: "lucide:list-todo" },
]);

const report = ref<Widget[]>([{ id: 4, title: "Revenue", icon: "lucide:chart-line" }]);

let nextId = 5;
const copy = (widget: Widget): Widget => ({ ...widget, id: nextId++ });

const remove = (widget: Widget) => {
  report.value = report.value.filter((item) => item.id !== widget.id);
};
</script>

<template>
  <div class="grid w-full max-w-xl gap-4 sm:grid-cols-2">
    <div class="flex flex-col gap-2">
      <p class="text-sm font-medium">Widgets</p>
      <UiDraggable
        v-model="palette"
        group="widgets"
        pull="clone"
        :clone="copy"
        :accept="false"
        :sort="false"
        class="flex flex-col gap-2"
      >
        <UiDraggableItem
          v-for="widget in palette"
          :key="widget.id"
          :value="widget"
          class="flex h-11 items-center gap-2 rounded-xl border bg-background px-3 text-sm"
        >
          <UiIcon :name="widget.icon" class="text-theme" />
          {{ widget.title }}
        </UiDraggableItem>
      </UiDraggable>
    </div>

    <div class="flex flex-col gap-2">
      <p class="text-sm font-medium">Your report</p>
      <UiDraggable
        v-model="report"
        group="widgets"
        class="flex min-h-40 flex-1 flex-col gap-2 rounded-2xl border border-dashed p-2 transition-colors data-[drag=over]:border-primary"
      >
        <UiDraggableItem
          v-for="widget in report"
          :key="widget.id"
          :value="widget"
          class="flex h-11 items-center gap-2 rounded-xl border bg-background pr-1.5 pl-3 text-sm"
        >
          <UiIcon :name="widget.icon" class="text-theme" />
          <span class="flex-1">{{ widget.title }}</span>
          <UiButton variant="ghost" size="icon-sm" aria-label="Remove widget" @click="remove(widget)">
            <UiIcon name="lucide:x" />
          </UiButton>
        </UiDraggableItem>
      </UiDraggable>
    </div>
  </div>
</template>
