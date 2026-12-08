<script setup lang="ts">
import { UiIcon, UiTabs, UiTabsContent, UiTabsList, UiTabsTrigger } from "@rosalana/ui";

const activity = [
  { who: "Jana", what: "moved Pricing page to Review", when: "2 h ago" },
  { who: "Petr", what: "commented on Onboarding emails", when: "5 h ago" },
  { who: "Eva", what: "closed Fix the signup form", when: "Yesterday" },
];
</script>

<template>
  <UiTabs default-value="overview" class="w-full max-w-md">
    <UiTabsList aria-label="Project">
      <UiTabsTrigger value="overview">
        <UiIcon name="lucide:layout-dashboard" />
        Overview
      </UiTabsTrigger>
      <UiTabsTrigger value="activity">
        <UiIcon name="lucide:activity" />
        Activity
      </UiTabsTrigger>
      <UiTabsTrigger value="files">
        <UiIcon name="lucide:folder" />
        Files
      </UiTabsTrigger>
    </UiTabsList>

    <UiTabsContent value="overview" class="grid grid-cols-3 gap-3">
      <div v-for="stat in [['Tasks', '42'], ['Done', '28'], ['Members', '6']]" :key="stat[0]" class="rounded-xl border p-3">
        <p class="text-xs text-theme">{{ stat[0] }}</p>
        <p class="text-xl font-semibold">{{ stat[1] }}</p>
      </div>
    </UiTabsContent>
    <UiTabsContent value="activity">
      <ul class="divide-y rounded-xl border text-sm">
        <li v-for="item in activity" :key="item.what" class="flex gap-1 px-3 py-2.5">
          <span class="font-medium">{{ item.who }}</span>
          <span class="truncate text-theme">{{ item.what }}</span>
          <span class="ml-auto shrink-0 text-xs text-theme">{{ item.when }}</span>
        </li>
      </ul>
    </UiTabsContent>
    <UiTabsContent value="files" class="rounded-xl border border-dashed p-6 text-center text-sm text-theme">
      No files yet. Drop them here to share them with the project.
    </UiTabsContent>
  </UiTabs>
</template>
