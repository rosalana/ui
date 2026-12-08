<script setup lang="ts">
import {
  UiIcon,
  UiMenubar,
  UiMenubarContent,
  UiMenubarItem,
  UiMenubarMenu,
  UiMenubarSeparator,
  UiMenubarShortcut,
  UiMenubarTrigger,
} from "@rosalana/ui";
</script>

<template>
  <UiMenubar>
    <UiMenubarMenu>
      <UiMenubarTrigger>File</UiMenubarTrigger>
      <UiMenubarContent class="w-56">
        <UiMenubarItem>
          <UiIcon name="lucide:file-plus" />
          New document
          <UiMenubarShortcut>⌘N</UiMenubarShortcut>
        </UiMenubarItem>
        <UiMenubarItem>
          <UiIcon name="lucide:folder-open" />
          Open…
          <UiMenubarShortcut>⌘O</UiMenubarShortcut>
        </UiMenubarItem>
        <UiMenubarItem>
          <UiIcon name="lucide:copy" />
          Duplicate
          <UiMenubarShortcut>⌘D</UiMenubarShortcut>
        </UiMenubarItem>
        <UiMenubarItem disabled>
          <UiIcon name="lucide:archive" />
          Archive
        </UiMenubarItem>
        <UiMenubarSeparator />
        <UiMenubarItem variant="destructive">
          <UiIcon name="lucide:trash-2" />
          Delete
        </UiMenubarItem>
      </UiMenubarContent>
    </UiMenubarMenu>

    <UiMenubarMenu>
      <UiMenubarTrigger>Edit</UiMenubarTrigger>
      <UiMenubarContent class="w-56">
        <UiMenubarItem>
          <UiIcon name="lucide:undo-2" />
          Undo
          <UiMenubarShortcut>⌘Z</UiMenubarShortcut>
        </UiMenubarItem>
        <UiMenubarItem>
          <UiIcon name="lucide:redo-2" />
          Redo
          <UiMenubarShortcut>⇧⌘Z</UiMenubarShortcut>
        </UiMenubarItem>
        <UiMenubarSeparator />
        <UiMenubarItem>
          <UiIcon name="lucide:scissors" />
          Cut
          <UiMenubarShortcut>⌘X</UiMenubarShortcut>
        </UiMenubarItem>
        <UiMenubarItem>
          <UiIcon name="lucide:clipboard" />
          Paste
          <UiMenubarShortcut>⌘V</UiMenubarShortcut>
        </UiMenubarItem>
      </UiMenubarContent>
    </UiMenubarMenu>

    <UiMenubarMenu>
      <UiMenubarTrigger>Help</UiMenubarTrigger>
      <UiMenubarContent class="w-56">
        <UiMenubarItem>
          <UiIcon name="lucide:book-open" />
          Documentation
        </UiMenubarItem>
        <UiMenubarItem>
          <UiIcon name="lucide:keyboard" />
          Keyboard shortcuts
          <UiMenubarShortcut>⌘/</UiMenubarShortcut>
        </UiMenubarItem>
        <UiMenubarItem>
          <UiIcon name="lucide:life-buoy" />
          Contact support
        </UiMenubarItem>
      </UiMenubarContent>
    </UiMenubarMenu>
  </UiMenubar>
</template>
