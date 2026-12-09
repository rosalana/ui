<script setup lang="ts">
import {
  UiBadge,
  UiTable,
  UiTableBody,
  UiTableCaption,
  UiTableCell,
  UiTableFooter,
  UiTableHead,
  UiTableHeader,
  UiTableRow,
} from "@rosalana/ui";

const invoices = [
  { id: "INV-1042", client: "Acme Studio", issued: "Mar 3", hours: 32, amount: 2400, status: "paid" },
  { id: "INV-1043", client: "Northwind", issued: "Mar 8", hours: 18, amount: 1350, status: "pending" },
  { id: "INV-1044", client: "Globex", issued: "Mar 14", hours: 24, amount: 1800, status: "pending" },
  { id: "INV-1045", client: "Initech", issued: "Mar 21", hours: 8, amount: 600, status: "overdue" },
];

const statusVariant = {
  paid: "default",
  pending: "secondary",
  overdue: "outline",
} as const;

const total = invoices.reduce((sum, row) => sum + row.amount, 0);
</script>

<template>
  <UiTable>
    <UiTableCaption class="px-3 pb-3">Invoices issued in March</UiTableCaption>
    <UiTableHeader>
      <UiTableRow>
        <UiTableHead class="pl-4">Invoice</UiTableHead>
        <UiTableHead>Client</UiTableHead>
        <UiTableHead>Issued</UiTableHead>
        <UiTableHead class="text-right">Hours</UiTableHead>
        <UiTableHead>Status</UiTableHead>
        <UiTableHead class="pr-4 text-right">Amount</UiTableHead>
      </UiTableRow>
    </UiTableHeader>
    <UiTableBody>
      <UiTableRow v-for="row in invoices" :key="row.id">
        <UiTableCell class="pl-4 font-medium">{{ row.id }}</UiTableCell>
        <UiTableCell>{{ row.client }}</UiTableCell>
        <UiTableCell class="text-theme">{{ row.issued }}</UiTableCell>
        <UiTableCell class="text-right">{{ row.hours }}</UiTableCell>
        <UiTableCell>
          <UiBadge :variant="statusVariant[row.status as keyof typeof statusVariant]" class="capitalize">
            {{ row.status }}
          </UiBadge>
        </UiTableCell>
        <UiTableCell class="pr-4 text-right font-medium">{{ row.amount }} €</UiTableCell>
      </UiTableRow>
    </UiTableBody>
    <UiTableFooter>
      <UiTableRow>
        <UiTableCell colspan="5" class="pl-4">Total</UiTableCell>
        <UiTableCell class="pr-4 text-right">{{ total }} €</UiTableCell>
      </UiTableRow>
    </UiTableFooter>
  </UiTable>
</template>
