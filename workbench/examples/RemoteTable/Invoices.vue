<script setup lang="ts">
import { onMounted, reactive, ref } from "vue";
import { RemoteTable, type Column } from "@rosalana/ui";

type Invoice = { id: number; number: string; client: string; amount: number };

const all: Invoice[] = Array.from({ length: 27 }, (_, index) => ({
  id: index + 1,
  number: `INV-2026-${String(index + 1).padStart(3, "0")}`,
  client: ["Northwind", "Acme Studio", "Bluefield", "Lumen Labs", "Orbit Media", "Greenleaf"][index % 6],
  amount: 400 + ((index * 137) % 2600),
}));

const columns: Column<Invoice>[] = [
  { key: "number", header: "Invoice", toggleable: false },
  { key: "client", header: "Client" },
  { key: "amount", header: "Amount", searchable: false },
];

const rows = ref<Invoice[]>([]);
const total = ref(0);
const loading = ref(true);
const query = reactive({
  page: 1,
  size: 5,
  search: "",
  sort: { id: null as string | null, order: "asc" as "asc" | "desc" },
});

// Stands in for the server: it filters, sorts and slices, then answers after a short delay.
function load() {
  loading.value = true;
  setTimeout(() => {
    const needle = query.search.toLowerCase();
    const key = query.sort.id as keyof Invoice | null;
    const matching = all
      .filter((row) => `${row.number} ${row.client}`.toLowerCase().includes(needle))
      .sort((a, b) =>
        key ? String(a[key]).localeCompare(String(b[key]), "en", { numeric: true }) * (query.sort.order === "asc" ? 1 : -1) : 0,
      );
    total.value = matching.length;
    rows.value = matching.slice((query.page - 1) * query.size, query.page * query.size);
    loading.value = false;
  }, 500);
}

onMounted(load);
</script>

<template>
  <RemoteTable
    class="w-full"
    :data="rows"
    :total="total"
    :columns="columns"
    row-key="id"
    :page="query.page"
    :size="query.size"
    :page-size-options="[5, 10]"
    :loading="loading"
    @update:page="query.page = $event"
    @update:size="(query.size = $event), (query.page = 1)"
    @update:search="(query.search = $event), (query.page = 1)"
    @update:sort="query.sort = $event"
    @update="load"
  >
    <template #empty-state>No invoice matches your search.</template>
  </RemoteTable>
</template>
