<script setup lang="ts">
import { onMounted, ref } from "vue";
import { RemoteTable, useSonner, type Column } from "@rosalana/ui";

type Member = { id: number; name: string; role: string; projects: number };

const sonner = useSonner();

const workspace: Member[] = [
  { id: 1, name: "Anna Nováková", role: "Owner", projects: 12 },
  { id: 2, name: "Jan Dvořák", role: "Admin", projects: 9 },
  { id: 3, name: "Eva Králová", role: "Member", projects: 7 },
  { id: 4, name: "Petr Svoboda", role: "Guest", projects: 4 },
];

const columns: Column<Member>[] = [
  { key: "name", header: "Member", toggleable: false },
  { key: "role", header: "Role" },
  { key: "projects", header: "Projects" },
];

const members = ref<Member[]>([]);
const loading = ref(true);

// Stands in for the request that reloads the page from the server.
function load() {
  loading.value = true;
  setTimeout(() => {
    members.value = [...workspace];
    loading.value = false;
  }, 700);
}

// Stands in for the delete request, followed by a reload of the page.
function remove(member: Member) {
  const index = workspace.findIndex((item) => item.id === member.id);
  workspace.splice(index, 1);
  sonner.success(`${member.name} removed from the workspace`);
  load();
}

onMounted(load);
</script>

<template>
  <RemoteTable
    class="w-full"
    :data="members"
    :total="members.length"
    :columns="columns"
    row-key="id"
    :loading="loading"
    :show-search="false"
    :paginate="false"
    :header-actions="(isLoading) => [{ label: 'Refresh', icon: 'lucide:refresh-cw', disabled: isLoading.value, onClick: load }]"
    :row-actions="
      (member) => [
        { label: 'View profile', icon: 'lucide:user', onClick: () => sonner.info(`Opening ${member.name}`) },
        { divider: true },
        { label: 'Remove from workspace', icon: 'lucide:trash-2', class: 'text-destructive', onClick: () => remove(member) },
      ]
    "
  >
    <template #empty-state>No members yet. Invite colleagues to join the workspace.</template>
  </RemoteTable>
</template>
