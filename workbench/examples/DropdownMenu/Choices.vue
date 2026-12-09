<script setup lang="ts">
import { ref } from "vue";
import {
  UiButton,
  UiDropdownMenu,
  UiDropdownMenuCheckboxItem,
  UiDropdownMenuContent,
  UiDropdownMenuLabel,
  UiDropdownMenuRadioGroup,
  UiDropdownMenuRadioItem,
  UiDropdownMenuSeparator,
  UiDropdownMenuTrigger,
  UiIcon,
} from "@rosalana/ui";

const sort = ref("newest");
const showCompleted = ref(true);
const showArchived = ref(false);
</script>

<template>
  <UiDropdownMenu>
    <UiDropdownMenuTrigger as-child>
      <UiButton variant="outline">
        <UiIcon name="lucide:sliders-horizontal" />
        View options
      </UiButton>
    </UiDropdownMenuTrigger>
    <UiDropdownMenuContent class="w-56" align="start">
      <UiDropdownMenuLabel>Sort projects</UiDropdownMenuLabel>
      <UiDropdownMenuRadioGroup v-model="sort">
        <UiDropdownMenuRadioItem value="newest">Newest first</UiDropdownMenuRadioItem>
        <UiDropdownMenuRadioItem value="name">By name</UiDropdownMenuRadioItem>
        <UiDropdownMenuRadioItem value="members">Most members</UiDropdownMenuRadioItem>
      </UiDropdownMenuRadioGroup>
      <UiDropdownMenuSeparator />
      <UiDropdownMenuLabel>Show</UiDropdownMenuLabel>
      <UiDropdownMenuCheckboxItem v-model="showCompleted">
        Completed projects
      </UiDropdownMenuCheckboxItem>
      <UiDropdownMenuCheckboxItem v-model="showArchived">
        Archived projects
      </UiDropdownMenuCheckboxItem>
    </UiDropdownMenuContent>
  </UiDropdownMenu>
</template>
