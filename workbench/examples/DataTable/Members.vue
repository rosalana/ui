<script setup lang="ts">
import { h } from "vue";
import { DataTable, UiBadge, type Column } from "@rosalana/ui";

type Member = {
  id: number;
  name: string;
  role: string;
  office: string;
  projects: number;
  status: "active" | "invited" | "suspended";
};

const members: Member[] = [
  { id: 1, name: "Anna Nováková", role: "Designer", office: "Prague", projects: 4, status: "active" },
  { id: 2, name: "Jan Dvořák", role: "Developer", office: "Brno", projects: 6, status: "active" },
  { id: 3, name: "Eva Králová", role: "Product manager", office: "Ostrava", projects: 3, status: "invited" },
  { id: 4, name: "Petr Svoboda", role: "Developer", office: "Plzeň", projects: 5, status: "active" },
  { id: 5, name: "Marie Horáková", role: "Marketing", office: "Olomouc", projects: 2, status: "suspended" },
  { id: 6, name: "Tomáš Procházka", role: "Support", office: "Liberec", projects: 1, status: "invited" },
  { id: 7, name: "Lucie Marešová", role: "Designer", office: "Zlín", projects: 4, status: "active" },
  { id: 8, name: "Ondřej Černý", role: "Accountant", office: "Pardubice", projects: 2, status: "invited" },
];

const statusVariant = {
  active: "default",
  invited: "secondary",
  suspended: "outline",
} as const;

const columns: Column<Member>[] = [
  { key: "name", header: "Name", toggleable: false },
  { key: "role", header: "Role" },
  { key: "office", header: "Office" },
  { key: "projects", header: "Projects", searchable: false },
  {
    key: "status",
    header: "Status",
    render: (member) =>
      h(UiBadge, { variant: statusVariant[member.status], class: "capitalize" }, () => member.status),
  },
];
</script>

<template>
  <DataTable
    :data="members"
    :columns="columns"
    row-key="id"
    :page="1"
    :page-size="5"
    :page-size-options="[5, 10]"
  />
</template>
