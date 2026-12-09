<script setup lang="ts">
import { ref } from "vue";
import {
  UiContextMenu,
  UiContextMenuCheckboxItem,
  UiContextMenuContent,
  UiContextMenuItem,
  UiContextMenuLabel,
  UiContextMenuRadioGroup,
  UiContextMenuRadioItem,
  UiContextMenuSeparator,
  UiContextMenuSub,
  UiContextMenuSubContent,
  UiContextMenuSubTrigger,
  UiContextMenuTrigger,
} from "@rosalana/ui";

const layout = ref("board");
const showDueDates = ref(true);
const showAssignees = ref(false);
</script>

<template>
  <UiContextMenu>
    <UiContextMenuTrigger
      class="flex h-40 w-full max-w-sm items-center justify-center rounded-2xl border border-dashed text-sm text-theme"
    >
      Right-click the task board
    </UiContextMenuTrigger>
    <UiContextMenuContent class="w-56">
      <UiContextMenuLabel>Board</UiContextMenuLabel>
      <UiContextMenuCheckboxItem v-model="showDueDates">Show due dates</UiContextMenuCheckboxItem>
      <UiContextMenuCheckboxItem v-model="showAssignees">Show assignees</UiContextMenuCheckboxItem>
      <UiContextMenuSeparator />
      <UiContextMenuSub>
        <UiContextMenuSubTrigger>Layout</UiContextMenuSubTrigger>
        <UiContextMenuSubContent>
          <UiContextMenuRadioGroup v-model="layout">
            <UiContextMenuRadioItem value="board">Board</UiContextMenuRadioItem>
            <UiContextMenuRadioItem value="list">List</UiContextMenuRadioItem>
            <UiContextMenuRadioItem value="timeline">Timeline</UiContextMenuRadioItem>
          </UiContextMenuRadioGroup>
        </UiContextMenuSubContent>
      </UiContextMenuSub>
      <UiContextMenuSeparator />
      <UiContextMenuItem>Print board</UiContextMenuItem>
    </UiContextMenuContent>
  </UiContextMenu>
</template>
