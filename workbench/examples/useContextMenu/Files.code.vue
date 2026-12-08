<script setup lang="ts">
const folder = useTemplateRef("folder");
const rows = useTemplateRef("rows");

// The parent's menu: the empty space and every child without its own
useContextMenu(folder, () => [
  { label: "New folder", icon: "lucide:folder-plus", onClick: createFolder },
  { label: "Paste", icon: "lucide:clipboard-paste", disabled: !copied.value, onClick: paste },
]);

// A closer menu wins: each row, its icon and name included
useContextMenu(rows, (row) => [
  { label: "Open", onClick: () => open(row.dataset.file) },
  { label: "Duplicate", onClick: () => duplicate(row.dataset.file) },
  { label: "Copy", onClick: () => copy(row.dataset.file) },
  { label: "Delete", danger: true, onClick: () => remove(row.dataset.file) },
]);
</script>

<template>
  <div ref="folder">
    <div v-for="file in files" ref="rows" :data-file="file.name">
      <Icon :name="file.icon" /> {{ file.name }}
    </div>
  </div>
</template>
