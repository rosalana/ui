<script setup lang="ts">
import { ref } from "vue";
import { UiIcon, UiToggleGroup, UiToggleGroupItem } from "@rosalana/ui";

const view = ref("list");
</script>

<template>
  <UiToggleGroup v-model="view" type="single" variant="outline" size="icon" joined>
    <UiToggleGroupItem value="list" tooltip="List" aria-label="List">
      <UiIcon name="lucide:list" />
    </UiToggleGroupItem>
    <UiToggleGroupItem value="board" tooltip="Board" aria-label="Board">
      <UiIcon name="lucide:columns-3" />
    </UiToggleGroupItem>
    <UiToggleGroupItem value="calendar" tooltip="Calendar" aria-label="Calendar">
      <UiIcon name="lucide:calendar" />
    </UiToggleGroupItem>
  </UiToggleGroup>
</template>
