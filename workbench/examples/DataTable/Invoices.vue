<script setup lang="ts">
import { ref } from "vue";
import { DataTable, UiButton, useSonner, type Column } from "@rosalana/ui";
import { plural } from "@rosalana/ui/helpers";

type Invoice = {
  id: number;
  number: string;
  customer: string;
  email: string;
  paid: boolean;
};

const sonner = useSonner();

const invoices = ref<Invoice[]>([
  { id: 1, number: "INV-1041", customer: "Northwind s.r.o.", email: "billing@northwind.cz", paid: true },
  { id: 2, number: "INV-1042", customer: "Bluebird Studio", email: "hello@bluebird.cz", paid: true },
  { id: 3, number: "INV-1043", customer: "Atlas Logistics", email: "finance@atlas.cz", paid: false },
  { id: 4, number: "INV-1044", customer: "Greenleaf a.s.", email: "accounts@greenleaf.cz", paid: false },
  { id: 5, number: "INV-1045", customer: "Pixel & Co.", email: "office@pixelco.cz", paid: true },
]);
const selected = ref<Invoice[]>([]);
const table = ref<{ table: { state: { select: { clear(): void } } } }>();

const columns: Column<Invoice>[] = [
  { key: "number", header: "Invoice", toggleable: false },
  { key: "customer", header: "Customer" },
  { key: "email", header: "Email", hidden: true, relevant: true },
  { key: "paid", header: "Paid", render: (row) => (row.paid ? "Yes" : "No"), searchable: false },
];

function remove(ids: number[]) {
  invoices.value = invoices.value.filter((row) => !ids.includes(row.id));
  table.value?.table.state.select.clear();
  selected.value = [];
  sonner.success(`${ids.length} ${plural(ids.length, { one: "invoice", other: "invoices" })} removed`);
}

function remind(row: Invoice) {
  sonner.info(`Payment reminder sent to ${row.customer}`);
}
</script>

<template>
  <div class="w-full space-y-3">
    <DataTable
      ref="table"
      :data="invoices"
      :columns="columns"
      row-key="id"
      selectable
      :paginate="false"
      :row-actions="
        (row) => [
          { label: 'Send payment reminder', icon: 'lucide:mail', hidden: row.paid, onClick: () => remind(row) },
          { divider: true },
          { label: 'Remove', icon: 'lucide:trash-2', class: 'text-destructive', onClick: () => remove([row.id]) },
        ]
      "
      :header-actions="[
        { label: 'Export to CSV', icon: 'lucide:download', onClick: () => sonner.info('Export started') },
      ]"
      @select="selected = $event"
    >
      <template #empty-state>No invoices left. New ones will show up here.</template>
    </DataTable>
    <div class="flex items-center justify-between gap-3">
      <span class="text-sm text-theme">{{ selected.length }} selected</span>
      <UiButton
        variant="destructive"
        :disabled="!selected.length"
        @click="remove(selected.map((row) => row.id))"
      >
        Remove selected
      </UiButton>
    </div>
  </div>
</template>
