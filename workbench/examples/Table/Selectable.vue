<script setup lang="ts">
import { computed, ref } from "vue";
import {
  UiButton,
  UiCheckbox,
  UiTable,
  UiTableBody,
  UiTableCell,
  UiTableHead,
  UiTableHeader,
  UiTableRow,
  useSonner,
} from "@rosalana/ui";

const sonner = useSonner();

const projects = [
  { id: 1, name: "Website redesign", owner: "Anna Nováková", members: 6 },
  { id: 2, name: "Mobile app", owner: "Jan Dvořák", members: 9 },
  { id: 3, name: "Brand guidelines", owner: "Eva Králová", members: 3 },
  { id: 4, name: "Customer portal", owner: "Petr Svoboda", members: 5 },
];

const selected = ref<number[]>([]);

const allSelected = computed<boolean | "indeterminate">(() =>
  selected.value.length === projects.length
    ? true
    : selected.value.length > 0
      ? "indeterminate"
      : false,
);

function toggleAll() {
  selected.value = selected.value.length === projects.length ? [] : projects.map((project) => project.id);
}

function toggle(id: number) {
  selected.value = selected.value.includes(id)
    ? selected.value.filter((item) => item !== id)
    : [...selected.value, id];
}

function archive() {
  sonner.success(`${selected.value.length} projects archived`);
  selected.value = [];
}
</script>

<template>
  <div class="w-full space-y-4">
    <UiTable>
      <UiTableHeader>
        <UiTableRow>
          <UiTableHead class="w-10 pl-4">
            <UiCheckbox
              :model-value="allSelected"
              aria-label="Select all projects"
              @update:model-value="toggleAll"
            />
          </UiTableHead>
          <UiTableHead>Project</UiTableHead>
          <UiTableHead>Owner</UiTableHead>
          <UiTableHead class="pr-4 text-right">Members</UiTableHead>
        </UiTableRow>
      </UiTableHeader>
      <UiTableBody>
        <UiTableRow
          v-for="project in projects"
          :key="project.id"
          :data-state="selected.includes(project.id) ? 'selected' : undefined"
        >
          <UiTableCell class="pl-4">
            <UiCheckbox
              :model-value="selected.includes(project.id)"
              :aria-label="`Select ${project.name}`"
              @update:model-value="toggle(project.id)"
            />
          </UiTableCell>
          <UiTableCell class="font-medium">{{ project.name }}</UiTableCell>
          <UiTableCell class="text-theme">{{ project.owner }}</UiTableCell>
          <UiTableCell class="pr-4 text-right">{{ project.members }}</UiTableCell>
        </UiTableRow>
      </UiTableBody>
    </UiTable>
    <div class="flex items-center justify-between gap-3">
      <span class="text-sm text-theme">{{ selected.length }} of {{ projects.length }} projects selected</span>
      <UiButton :disabled="!selected.length" @click="archive">Archive projects</UiButton>
    </div>
  </div>
</template>
