<script setup lang="ts">
import { UiTabs, UiTabsContent, UiTabsList, UiTabsTrigger } from "@rosalana/ui";
</script>

<template>
  <!-- activation-mode="manual": arrow keys only move the focus, Enter or Space opens the panel -->
  <UiTabs
    default-value="profile"
    orientation="vertical"
    activation-mode="manual"
    class="w-full max-w-md"
  >
    <UiTabsList aria-label="Account settings">
      <UiTabsTrigger value="profile">Profile</UiTabsTrigger>
      <UiTabsTrigger value="notifications">Notifications</UiTabsTrigger>
      <UiTabsTrigger value="billing" disabled>Billing</UiTabsTrigger>
    </UiTabsList>
    <UiTabsContent value="profile" class="text-sm">
      Your name and avatar are shown to everyone in the workspace.
    </UiTabsContent>
    <UiTabsContent value="notifications" class="text-sm">
      Get an email when someone mentions you or assigns you a task.
    </UiTabsContent>
  </UiTabs>
</template>
