<script setup lang="ts">
import { UiIcon, UiResizableHandle, UiResizablePanel, UiResizablePanelGroup } from "@rosalana/ui";

const documents = ["Roadmap 2026", "Brand guidelines", "Onboarding checklist"];
</script>

<template>
  <!-- The group fills its parent, so the parent sets the size -->
  <div class="h-80 w-full overflow-hidden rounded-xl border bg-background">
    <UiResizablePanelGroup direction="horizontal">
      <UiResizablePanel :default-size="28" :min-size="20">
        <ul class="grid gap-0.5 p-2 text-sm">
          <li
            v-for="(name, index) in documents"
            :key="name"
            class="flex items-center gap-2 rounded-lg px-3 py-2"
            :class="index === 0 ? 'bg-muted font-medium' : 'text-theme'"
          >
            <UiIcon name="lucide:file-text" class="size-4" />
            <span class="truncate">{{ name }}</span>
          </li>
        </ul>
      </UiResizablePanel>
      <UiResizableHandle />
      <UiResizablePanel :default-size="72">
        <!-- A vertical group nested in the panel -->
        <UiResizablePanelGroup direction="vertical">
          <UiResizablePanel :default-size="65" :min-size="30">
            <div class="space-y-2 p-5 text-sm">
              <p class="text-base font-semibold">Roadmap 2026</p>
              <p class="text-theme">Ship the new dashboard in Q1 and the mobile app in Q3.</p>
            </div>
          </UiResizablePanel>
          <UiResizableHandle with-handle />
          <UiResizablePanel :default-size="35" :min-size="20">
            <div class="space-y-1 p-5 text-sm">
              <p class="font-medium">Comments</p>
              <p class="text-theme">Petr: Can we move the mobile app to Q2?</p>
            </div>
          </UiResizablePanel>
        </UiResizablePanelGroup>
      </UiResizablePanel>
    </UiResizablePanelGroup>
  </div>
</template>
