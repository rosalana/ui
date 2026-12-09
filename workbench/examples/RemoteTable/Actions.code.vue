<script setup lang="ts">
import { router } from "@inertiajs/vue3";
import { RemoteTable, type Column } from "@rosalana/ui";

type Member = { id: number; name: string; role: string; projects: number };

const props = defineProps<{ members: Member[] }>();

const columns: Column<Member>[] = [
  { key: "name", header: "Member", toggleable: false },
  { key: "role", header: "Role" },
  { key: "projects", header: "Projects" },
];

function refresh() {
  router.reload({ only: ["members"] });
}

// The flash message of the response is shown as a toast by the app layout.
function remove(member: Member) {
  router.delete(`/members/${member.id}`, { preserveScroll: true });
}
</script>

<template>
  <RemoteTable
    class="w-full"
    :data="props.members"
    :total="props.members.length"
    :columns="columns"
    row-key="id"
    :show-search="false"
    :paginate="false"
    :header-actions="(isLoading) => [{ label: 'Refresh', icon: 'lucide:refresh-cw', disabled: isLoading.value, onClick: refresh }]"
    :row-actions="
      (member) => [
        { label: 'View profile', icon: 'lucide:user', onClick: () => router.visit(`/members/${member.id}`) },
        { divider: true },
        { label: 'Remove from workspace', icon: 'lucide:trash-2', class: 'text-destructive', onClick: () => remove(member) },
      ]
    "
  >
    <template #empty-state>No members yet. Invite colleagues to join the workspace.</template>
  </RemoteTable>
</template>
