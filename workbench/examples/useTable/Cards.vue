<script setup lang="ts">
import { ref } from "vue";
import {
  ColumnRender,
  UiBadge,
  UiButton,
  UiCard,
  UiCardContent,
  UiInput,
  useTable,
  type Column,
} from "@rosalana/ui";

type Department = { id: number; name: string; city: string; members: number };

const departments = ref<Department[]>([
  { id: 1, name: "Engineering", city: "Prague", members: 14 },
  { id: 2, name: "Design", city: "Brno", members: 6 },
  { id: 3, name: "Marketing", city: "Prague", members: 8 },
  { id: 4, name: "Sales", city: "Ostrava", members: 11 },
  { id: 5, name: "Support", city: "Brno", members: 9 },
  { id: 6, name: "Finance", city: "Prague", members: 4 },
]);

const columns: Column<Department>[] = [
  { key: "name", header: "Department", bindTo: "title" },
  { key: "city", header: "City" },
  { key: "members", header: "Members", searchable: false },
];

// The same controller as for a table, only the template differs.
const table = useTable<Department>({
  get data() {
    return departments.value;
  },
  columns: columns.map((column) => ({ ...column })),
  options: { key: "id" },
  state: { pageSize: 4 },
});

const title = table.columns.binded("title");
const members = table.columns.getByKey("members")!;

function setSearch(value: unknown) {
  table.search = String(value ?? "");
  table.paginator.current = 1;
}
</script>

<template>
  <div class="w-full space-y-4">
    <div class="flex flex-wrap items-center gap-3">
      <UiInput
        :model-value="table.search"
        placeholder="Search departments…"
        aria-label="Search departments"
        class="min-w-48 flex-1"
        @update:model-value="setSearch"
      />
      <UiButton variant="outline" @click="table.sort(members)">Sort by members</UiButton>
    </div>
    <div class="grid gap-4 sm:grid-cols-2">
      <UiCard v-for="row in table.data.final" :key="table.getRowId(row)">
        <UiCardContent class="flex items-center justify-between gap-3 pt-6">
          <div>
            <h3 class="font-medium">
              <ColumnRender v-if="title" :column="title" :context="row" />
            </h3>
            <p class="text-sm text-theme">{{ row.city }}</p>
          </div>
          <UiBadge variant="outline">{{ row.members }} members</UiBadge>
        </UiCardContent>
      </UiCard>
    </div>
    <div class="flex items-center justify-between gap-3">
      <span class="text-sm text-theme">{{ table.data.filtered.length }} departments</span>
      <div class="flex gap-2">
        <UiButton variant="outline" size="sm" :disabled="table.paginator.first" @click="table.paginator.prev()">
          Previous
        </UiButton>
        <UiButton variant="outline" size="sm" :disabled="table.paginator.last" @click="table.paginator.next()">
          Next
        </UiButton>
      </div>
    </div>
  </div>
</template>
