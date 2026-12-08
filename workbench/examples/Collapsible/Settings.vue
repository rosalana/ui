<script setup lang="ts">
import { ref } from "vue";
import {
  UiButton,
  UiCollapsible,
  UiCollapsibleContent,
  UiCollapsibleTrigger,
  UiInput,
  UiLabel,
  UiSwitch,
} from "@rosalana/ui";

const name = ref("Marketing site");
const advanced = ref(false);
const slug = ref("marketing-site");
const isPrivate = ref(false);
const digest = ref(true);
</script>

<template>
  <form class="w-full max-w-sm space-y-5 rounded-2xl border bg-background p-6" @submit.prevent>
    <div class="space-y-1">
      <p class="font-semibold">New project</p>
      <p class="text-sm text-theme">The defaults suit most projects.</p>
    </div>

    <div class="space-y-2">
      <UiLabel for="project-name">Name</UiLabel>
      <UiInput id="project-name" v-model="name" />
    </div>

    <UiCollapsible v-model:open="advanced">
      <UiCollapsibleTrigger>Advanced settings</UiCollapsibleTrigger>

      <UiCollapsibleContent class="space-y-4 pt-4">
        <div class="space-y-2">
          <UiLabel for="project-slug">URL slug</UiLabel>
          <UiInput id="project-slug" v-model="slug" />
        </div>
        <div class="flex items-center justify-between gap-4">
          <div class="space-y-1">
            <UiLabel for="private">Private</UiLabel>
            <p class="text-xs text-theme">Only invited members can open it.</p>
          </div>
          <UiSwitch id="private" v-model="isPrivate" />
        </div>
        <div class="flex items-center justify-between gap-4">
          <div class="space-y-1">
            <UiLabel for="digest">Weekly digest</UiLabel>
            <p class="text-xs text-theme">Email a summary of activity.</p>
          </div>
          <UiSwitch id="digest" v-model="digest" />
        </div>
      </UiCollapsibleContent>
    </UiCollapsible>

    <UiButton type="submit" class="w-full">Create project</UiButton>
  </form>
</template>
