<script setup lang="ts">
import { computed, ref } from "vue";
import {
  ColumnRender,
  UiBadge,
  UiButton,
  UiCheckbox,
  UiTable,
  UiTableBody,
  UiTableCell,
  UiTableHead,
  UiTableHeader,
  UiTableRow,
  useSonner,
  useTable,
  type Column,
} from "@rosalana/ui";

type Invoice = { id: number; number: string; client: string; amount: number };

const sonner = useSonner();

const invoices = ref<Invoice[]>([
  { id: 1, number: "INV-1041", client: "Northwind", amount: 1200 },
  { id: 2, number: "INV-1042", client: "Bluebird Labs", amount: 850 },
  { id: 3, number: "INV-1043", client: "Lumen Studio", amount: 2400 },
  { id: 4, number: "INV-1044", client: "Northwind", amount: 600 },
  { id: 5, number: "INV-1045", client: "Cobalt Systems", amount: 1750 },
  { id: 6, number: "INV-1046", client: "Fernhill", amount: 920 },
]);

const columns: Column<Invoice>[] = [
  { key: "number", header: "Invoice", toggleable: false },
  { key: "client", header: "Client" },
  { key: "amount", header: "Amount (EUR)" },
];

const table = useTable<Invoice>({
  get data() {
    return invoices.value;
  },
  columns: columns.map((column) => ({ ...column })),
  options: { key: "id" },
  state: { pageSize: 3 },
});

const selectedTotal = computed(() =>
  table.data.selected.reduce((sum, invoice) => sum + (invoice?.amount ?? 0), 0),
);

function remove() {
  const ids = table.data.selected.map((invoice) => invoice?.id);
  invoices.value = invoices.value.filter((invoice) => !ids.includes(invoice.id));
  table.state.select.clear();
  table.paginator.current = 1;
  sonner.success(`${ids.length} invoices deleted`);
}
</script>

<template>
  <div class="w-full space-y-4">
    <UiTable>
      <UiTableHeader>
        <UiTableRow>
          <UiTableHead class="w-10 pl-4">
            <UiCheckbox
              :model-value="table.select.isAllOnPage() && table.data.final.length > 0"
              :disabled="!table.data.final.length"
              aria-label="Select the invoices on this page"
              @update:model-value="table.select.toggleAll()"
            />
          </UiTableHead>
          <UiTableHead v-for="column in table.columns.visible" :key="column.id">
            {{ column.header }}
          </UiTableHead>
        </UiTableRow>
      </UiTableHeader>
      <UiTableBody>
        <UiTableRow
          v-for="row in table.data.final"
          :key="table.getRowId(row)"
          :data-state="table.select.isSelected(row) ? 'selected' : undefined"
        >
          <UiTableCell class="pl-4">
            <UiCheckbox
              :model-value="table.select.isSelected(row)"
              :aria-label="`Select ${row.number}`"
              @update:model-value="table.select.toggle(row)"
            />
          </UiTableCell>
          <UiTableCell v-for="column in table.columns.visible" :key="column.id">
            <ColumnRender :column="column" :context="row" />
          </UiTableCell>
        </UiTableRow>
      </UiTableBody>
    </UiTable>

    <div class="flex flex-wrap items-center justify-between gap-3">
      <div class="flex items-center gap-2">
        <UiButton variant="outline" size="sm" :disabled="table.paginator.first" @click="table.paginator.prev()">
          Previous
        </UiButton>
        <UiButton variant="outline" size="sm" :disabled="table.paginator.last" @click="table.paginator.next()">
          Next
        </UiButton>
        <span class="text-sm text-theme">Page {{ table.paginator.current }} of {{ table.paginator.total }}</span>
      </div>
      <div class="flex items-center gap-3">
        <UiBadge variant="outline">
          {{ table.data.selected.length }} selected · {{ selectedTotal }} EUR in total
        </UiBadge>
        <UiButton variant="destructive" size="sm" :disabled="!table.data.selected.length" @click="remove">
          Delete selected
        </UiButton>
      </div>
    </div>
  </div>
</template>
