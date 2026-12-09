<script setup lang="ts">
import { ref } from "vue";
import {
  UiCommand,
  UiCommandEmpty,
  UiCommandGroup,
  UiCommandInput,
  UiCommandItem,
  UiCommandList,
  UiCommandSeparator,
  UiCommandShortcut,
  UiIcon,
  useSonner,
} from "@rosalana/ui";

const sonner = useSonner();
const picked = ref<string>();

function run(value: unknown) {
  if (typeof value !== "string") return;
  picked.value = undefined;
  sonner.default(`Ran "${value}"`);
}
</script>

<template>
  <UiCommand class="w-full max-w-sm" :model-value="picked" @update:model-value="run">
    <UiCommandInput placeholder="Type a command or search..." />
    <UiCommandList>
      <UiCommandEmpty>No command found.</UiCommandEmpty>
      <UiCommandGroup heading="Projects">
        <UiCommandItem value="Create project">
          <UiIcon name="lucide:folder-plus" />
          Create project
          <UiCommandShortcut>⌘N</UiCommandShortcut>
        </UiCommandItem>
        <UiCommandItem value="Open calendar">
          <UiIcon name="lucide:calendar" />
          Open calendar
        </UiCommandItem>
        <UiCommandItem value="Export report" disabled>
          <UiIcon name="lucide:download" />
          Export report
        </UiCommandItem>
      </UiCommandGroup>
      <UiCommandSeparator />
      <UiCommandGroup heading="Members">
        <UiCommandItem value="Invite a member">
          <UiIcon name="lucide:user-plus" />
          Invite a member
          <UiCommandShortcut>⌘I</UiCommandShortcut>
        </UiCommandItem>
        <UiCommandItem value="Manage roles">
          <UiIcon name="lucide:shield" />
          Manage roles
        </UiCommandItem>
      </UiCommandGroup>
    </UiCommandList>
  </UiCommand>
</template>
