<script setup lang="ts">
import { ref } from "vue";
import {
  UiButton,
  UiLabel,
  UiSelect,
  UiSelectContent,
  UiSelectItem,
  UiSelectTrigger,
  UiSelectValue,
} from "@rosalana/ui";

const workspace = ref<string>();
const locked = ref("owner");
</script>

<template>
  <form class="flex w-full max-w-xs flex-col gap-4" @submit.prevent>
    <div class="flex flex-col gap-1.5">
      <UiLabel for="join-workspace">Workspace</UiLabel>
      <UiSelect v-model="workspace" name="workspace" required>
        <UiSelectTrigger id="join-workspace">
          <UiSelectValue placeholder="Pick a workspace" />
        </UiSelectTrigger>
        <UiSelectContent>
          <UiSelectItem value="acme">Acme Studio</UiSelectItem>
          <UiSelectItem value="northwind">Northwind</UiSelectItem>
          <UiSelectItem value="globex">Globex</UiSelectItem>
        </UiSelectContent>
      </UiSelect>
    </div>

    <div class="flex flex-col gap-1.5">
      <UiLabel for="join-role">Role</UiLabel>
      <UiSelect v-model="locked" disabled>
        <UiSelectTrigger id="join-role">
          <UiSelectValue />
        </UiSelectTrigger>
        <UiSelectContent>
          <UiSelectItem value="owner">Owner</UiSelectItem>
          <UiSelectItem value="member">Member</UiSelectItem>
        </UiSelectContent>
      </UiSelect>
      <p class="text-xs text-theme">Whoever creates a workspace is always its owner.</p>
    </div>

    <UiButton type="submit" :disabled="!workspace" class="self-end">Continue</UiButton>
  </form>
</template>
