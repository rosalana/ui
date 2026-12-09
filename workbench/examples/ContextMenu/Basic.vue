<script setup lang="ts">
import {
  UiContextMenu,
  UiContextMenuContent,
  UiContextMenuItem,
  UiContextMenuSeparator,
  UiContextMenuShortcut,
  UiContextMenuTrigger,
  UiIcon,
} from "@rosalana/ui";
</script>

<template>
  <UiContextMenu>
    <UiContextMenuTrigger
      class="flex h-40 w-full max-w-sm items-center justify-center rounded-2xl border border-dashed text-sm text-theme"
    >
      Right-click a project card
    </UiContextMenuTrigger>
    <UiContextMenuContent class="w-56">
      <UiContextMenuItem>
        <UiIcon name="lucide:folder-open" />
        Open project
        <UiContextMenuShortcut>⌘O</UiContextMenuShortcut>
      </UiContextMenuItem>
      <UiContextMenuItem>
        <UiIcon name="lucide:pencil" />
        Rename project
        <UiContextMenuShortcut>F2</UiContextMenuShortcut>
      </UiContextMenuItem>
      <UiContextMenuItem disabled>
        <UiIcon name="lucide:archive" />
        Archive
      </UiContextMenuItem>
      <UiContextMenuSeparator />
      <UiContextMenuItem variant="destructive">
        <UiIcon name="lucide:trash-2" />
        Delete project
      </UiContextMenuItem>
    </UiContextMenuContent>
  </UiContextMenu>
</template>
