<script setup lang="ts">
import { onMounted, ref } from "vue";
import {
  ColumnRender,
  HeaderRender,
  UiButton,
  UiIcon,
  UiInput,
  UiSkeleton,
  UiTable,
  UiTableBody,
  UiTableCell,
  UiTableHead,
  UiTableHeader,
  UiTableRow,
  useRemoteTable,
  type Column,
} from "@rosalana/ui";

type Client = { id: number; name: string; city: string; projects: number };

const clients: Client[] = [
  ["Northwind", "Prague", 21], ["Bluebird Labs", "Brno", 15], ["Lumen Studio", "Ostrava", 12], ["Brightpath", "Plzeň", 3],
  ["Cobalt Systems", "Olomouc", 18], ["Fernhill", "Liberec", 9], ["Kestrel Media", "Zlín", 14], ["Orbit Logistics", "Pardubice", 6],
  ["Pinecrest", "Ostrava", 11], ["Vantage Health", "Brno", 7],
].map(([name, city, projects], index) => ({ id: index + 1, name, city, projects }) as Client);

const columns: Column<Client>[] = [
  { key: "name", header: "Client", toggleable: false },
  { key: "city", header: "City" },
  { key: "projects", header: "Projects", searchable: false },
];

const rows = ref<Client[]>([]);
const total = ref(0);
const loading = ref(true);
let version = 0;

// Stands in for the request: the server filters, sorts and slices, then answers.
function load() {
  const current = ++version;
  loading.value = true;
  const sort = table.state.sort;
  const key = sort.id ? (table.columns.getById(sort.id)?.key as keyof Client | undefined) : undefined;
  const search = table.state.search.toLowerCase();
  const size = Number(table.paginator.size);
  setTimeout(() => {
    if (current !== version) return;
    const matching = clients
      .filter((client) => `${client.name} ${client.city}`.toLowerCase().includes(search))
      .sort((a, b) =>
        key ? String(a[key]).localeCompare(String(b[key]), "en", { numeric: true }) * (sort.order === "asc" ? 1 : -1) : 0,
      );
    total.value = matching.length;
    rows.value = matching.slice((table.paginator.current - 1) * size, table.paginator.current * size);
    loading.value = false;
  }, 400);
}

const table = useRemoteTable<Client>({
  get data() {
    return rows.value;
  },
  get total() {
    return total.value;
  },
  columns: columns.map((column) => ({ ...column })),
  options: { key: "id", id: "clients" },
  state: { pageSize: 4 },
  on: { page: load, pageSize: load, sort: load, search: load },
});

function sortIcon(id: string) {
  if (table.state.sort.id !== id) return "lucide:arrows-up-down";
  return table.state.sort.order === "asc" ? "lucide:arrow-up" : "lucide:arrow-down";
}

onMounted(load);
</script>

<template>
  <div class="w-full space-y-4">
    <UiInput
      :model-value="table.search"
      placeholder="Search clients or cities…"
      aria-label="Search clients"
      class="max-w-sm"
      @update:model-value="table.search = String($event ?? '')"
    />
    <UiTable>
      <UiTableHeader>
        <UiTableRow>
          <UiTableHead v-for="column in table.columns.visible" :key="column.id">
            <UiButton variant="clear" size="sm" class="-ml-3 h-8" @click="table.sort(column)">
              <HeaderRender :column="column" :context="table" />
              <UiIcon :name="sortIcon(column.id)" class="ml-2 size-4" />
            </UiButton>
          </UiTableHead>
        </UiTableRow>
      </UiTableHeader>
      <UiTableBody>
        <template v-if="loading">
          <UiTableRow v-for="i in 4" :key="i">
            <UiTableCell v-for="column in table.columns.visible" :key="column.id">
              <UiSkeleton class="my-2 h-4 w-full" />
            </UiTableCell>
          </UiTableRow>
        </template>
        <UiTableRow v-else-if="!table.data.final.length">
          <UiTableCell :colspan="table.columns.visible.length" class="h-24 text-center text-theme">
            No client found.
          </UiTableCell>
        </UiTableRow>
        <UiTableRow v-else v-for="row in table.data.final" :key="table.getRowId(row)">
          <UiTableCell v-for="column in table.columns.visible" :key="column.id">
            <ColumnRender :column="column" :context="row" />
          </UiTableCell>
        </UiTableRow>
      </UiTableBody>
    </UiTable>
    <div class="flex items-center justify-between gap-3">
      <span class="text-sm text-theme">
        {{ table.data.total }} clients, page {{ table.paginator.current }} of {{ table.paginator.total }}
      </span>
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
