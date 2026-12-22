<script setup lang="ts">
import { ref } from "vue";
import {
  UiDraggable,
  UiDraggableHandle,
  UiDraggableItem,
  UiTable,
  UiTableBody,
  UiTableCell,
  UiTableHead,
  UiTableHeader,
  UiTableRow,
} from "@rosalana/ui";

const members = ref([
  { id: 1, name: "Anna Novak", role: "Owner", email: "anna@example.com" },
  { id: 2, name: "Peter Smith", role: "Admin", email: "peter@example.com" },
  { id: 3, name: "Lucy Brown", role: "Member", email: "lucy@example.com" },
  { id: 4, name: "Tom Green", role: "Member", email: "tom@example.com" },
]);
</script>

<template>
  <UiTable>
    <UiTableHeader>
      <UiTableRow>
        <UiTableHead class="w-12"><span class="sr-only">Order</span></UiTableHead>
        <UiTableHead>Name</UiTableHead>
        <UiTableHead>Role</UiTableHead>
        <UiTableHead>Email</UiTableHead>
      </UiTableRow>
    </UiTableHeader>
    <UiDraggable v-model="members" as-child>
      <UiTableBody>
        <UiDraggableItem v-for="member in members" :key="member.id" :value="member" as-child>
          <UiTableRow>
            <UiTableCell><UiDraggableHandle class="size-6" /></UiTableCell>
            <UiTableCell class="font-medium">{{ member.name }}</UiTableCell>
            <UiTableCell>{{ member.role }}</UiTableCell>
            <UiTableCell>{{ member.email }}</UiTableCell>
          </UiTableRow>
        </UiDraggableItem>
      </UiTableBody>
    </UiDraggable>
  </UiTable>
</template>
