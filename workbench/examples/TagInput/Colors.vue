<script setup lang="ts">
import { ref } from "vue";
import { UiLabel, UiTagInput, UiTagInputInput, UiTagInputItem } from "@rosalana/ui";

const labels = ref(["Urgent", "Bug", "Frontend", "Q3"]);

// Each tag takes its own color, the rest stay neutral
const colors: Record<string, "red" | "amber" | "sky"> = { Urgent: "red", Bug: "amber", Frontend: "sky" };
</script>

<template>
  <div class="flex w-full max-w-sm flex-col gap-1.5">
    <UiLabel for="issue-labels">Issue labels</UiLabel>
    <UiTagInput v-model="labels">
      <UiTagInputItem
        v-for="label in labels"
        :key="label"
        :value="label"
        :color="colors[label]"
        :deletable="label !== 'Urgent'"
      />
      <UiTagInputInput id="issue-labels" placeholder="Add a label…" />
    </UiTagInput>
  </div>
</template>
