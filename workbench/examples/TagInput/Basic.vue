<script setup lang="ts">
import { ref } from "vue";
import { UiLabel, UiTagInput, UiTagInputInput, UiTagInputItem } from "@rosalana/ui";

const keywords = ref(["onboarding", "billing"]);
</script>

<template>
  <div class="flex w-full max-w-sm flex-col gap-1.5">
    <UiLabel for="project-keywords">Project keywords</UiLabel>
    <UiTagInput v-model="keywords">
      <UiTagInputItem v-for="keyword in keywords" :key="keyword" :value="keyword" />
      <UiTagInputInput id="project-keywords" placeholder="Add a keyword…" />
    </UiTagInput>
  </div>
</template>
