<script setup lang="ts">
import { h } from "vue";
import {
  ColumnRender,
  HeaderRender,
  UiBadge,
  UiButton,
  UiTable,
  UiTableBody,
  UiTableCell,
  UiTableHead,
  UiTableHeader,
  UiTableRow,
  useTableColumns,
  type Column,
} from "@rosalana/ui";

type Task = { id: number; name: string; assignee: string; hours: [number, number]; done: boolean };

const tasks: Task[] = [
  { id: 101, name: "Write onboarding emails", assignee: "Anna", hours: [6, 8], done: true },
  { id: 102, name: "Set up billing alerts", assignee: "Jan", hours: [5, 4], done: true },
  { id: 103, name: "Migrate the reports", assignee: "Eva", hours: [0, 12], done: false },
];

const definitions: Column<Task>[] = [
  { key: "name", header: "Task" },
  { key: "assignee", header: "Assignee" },
  {
    key: "hours",
    header: () => h("span", { class: "font-semibold" }, "Time spent"),
    render: (row) => (row.done ? `${row.hours[0]} h of ${row.hours[1]} h` : h("span", { class: "text-theme" }, "not tracked yet")),
  },
  {
    key: "done",
    header: "Status",
    render: (row) => h(UiBadge, { variant: row.done ? "default" : "secondary" }, () => (row.done ? "Done" : "Open")),
  },
];

const columns = useTableColumns<Task>(definitions);
let extra: ReturnType<typeof columns.add> | undefined;

function toggleId() {
  if (extra) {
    columns.remove(extra);
    extra = undefined;
  } else {
    extra = columns.add({ key: "id", header: "Task no.", index: 0 });
  }
}
</script>

<template>
  <div class="w-full space-y-4">
    <UiButton variant="outline" size="sm" @click="toggleId">Toggle task number column</UiButton>
    <UiTable>
      <UiTableHeader>
        <UiTableRow>
          <UiTableHead v-for="column in columns.visible" :key="column.id">
            <HeaderRender :column="column" :context="columns" />
          </UiTableHead>
        </UiTableRow>
      </UiTableHeader>
      <UiTableBody>
        <UiTableRow v-for="task in tasks" :key="task.id">
          <UiTableCell v-for="column in columns.visible" :key="column.id">
            <ColumnRender :column="column" :context="task" />
          </UiTableCell>
        </UiTableRow>
      </UiTableBody>
    </UiTable>
  </div>
</template>
