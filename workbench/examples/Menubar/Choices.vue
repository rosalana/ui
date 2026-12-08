<script setup lang="ts">
import { ref } from "vue";
import {
  UiIcon,
  UiMenubar,
  UiMenubarCheckboxItem,
  UiMenubarContent,
  UiMenubarItem,
  UiMenubarLabel,
  UiMenubarMenu,
  UiMenubarRadioGroup,
  UiMenubarRadioItem,
  UiMenubarSeparator,
  UiMenubarSub,
  UiMenubarSubContent,
  UiMenubarSubTrigger,
  UiMenubarTrigger,
} from "@rosalana/ui";

const showSidebar = ref(true);
const showComments = ref(false);
const density = ref("comfortable");
</script>

<template>
  <div class="grid justify-items-center gap-4">
    <UiMenubar>
      <UiMenubarMenu>
        <UiMenubarTrigger>View</UiMenubarTrigger>
        <UiMenubarContent class="w-52">
          <UiMenubarLabel>Show</UiMenubarLabel>
          <UiMenubarCheckboxItem v-model="showSidebar">Sidebar</UiMenubarCheckboxItem>
          <UiMenubarCheckboxItem v-model="showComments">Comments</UiMenubarCheckboxItem>
          <UiMenubarSeparator />
          <UiMenubarLabel>Density</UiMenubarLabel>
          <UiMenubarRadioGroup v-model="density">
            <UiMenubarRadioItem value="compact">Compact</UiMenubarRadioItem>
            <UiMenubarRadioItem value="comfortable">Comfortable</UiMenubarRadioItem>
            <UiMenubarRadioItem value="spacious">Spacious</UiMenubarRadioItem>
          </UiMenubarRadioGroup>
        </UiMenubarContent>
      </UiMenubarMenu>

      <UiMenubarMenu>
        <UiMenubarTrigger>Share</UiMenubarTrigger>
        <UiMenubarContent class="w-52">
          <UiMenubarItem>
            <UiIcon name="lucide:user-plus" />
            Invite people
          </UiMenubarItem>
          <UiMenubarItem>
            <UiIcon name="lucide:link" />
            Copy link
          </UiMenubarItem>
          <UiMenubarSeparator />
          <UiMenubarSub>
            <UiMenubarSubTrigger>
              <UiIcon name="lucide:download" />
              Export as
            </UiMenubarSubTrigger>
            <UiMenubarSubContent>
              <UiMenubarItem>PDF</UiMenubarItem>
              <UiMenubarItem>Word</UiMenubarItem>
              <UiMenubarItem>Markdown</UiMenubarItem>
            </UiMenubarSubContent>
          </UiMenubarSub>
        </UiMenubarContent>
      </UiMenubarMenu>
    </UiMenubar>

    <p class="text-sm text-theme">
      Sidebar {{ showSidebar ? "on" : "off" }} · Comments {{ showComments ? "on" : "off" }} ·
      {{ density }}
    </p>
  </div>
</template>
