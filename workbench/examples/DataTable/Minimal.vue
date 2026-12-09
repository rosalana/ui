<script setup lang="ts">
import { ref } from "vue";
import { DataTable, UiButton, type Column } from "@rosalana/ui";

type Meeting = { id: number; title: string; time: string; room: string };

const upcoming = ref<Meeting[]>([
  { id: 1, title: "Weekly sync", time: "09:00", room: "Room A" },
  { id: 2, title: "Design review", time: "10:30", room: "Room B" },
  { id: 3, title: "Client call", time: "14:00", room: "Room A" },
]);

const columns: Column<Meeting>[] = [
  { key: "title", header: "Meeting", sortable: false },
  { key: "time", header: "Starts" },
  { key: "room", header: "Room", sortable: false },
];
</script>

<template>
  <div class="w-full space-y-3">
    <DataTable
      :data="upcoming"
      :columns="columns"
      row-key="id"
      :show-search="false"
      :column-toggle="false"
      :paginate="false"
    >
      <template #empty-state>No more meetings today. Enjoy the focus time!</template>
    </DataTable>
    <UiButton variant="outline" size="sm" @click="upcoming = []">Finish the day</UiButton>
  </div>
</template>
