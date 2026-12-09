<script setup lang="ts">
import { computed, ref, useTemplateRef } from "vue";
import { UiIcon, useContextMenu, useSonner } from "@rosalana/ui";

const LIMIT = 6;
const sonner = useSonner();

const files = ref([
  { name: "Proposal.pdf", icon: "lucide:file-text" },
  { name: "Budget.xlsx", icon: "lucide:file-spreadsheet" },
  { name: "Office photo.jpg", icon: "lucide:file-image" },
]);
const copied = ref<string | null>(null);
const full = computed(() => files.value.length >= LIMIT);

function add(name: string, icon: string) {
  let unique = name;
  for (let n = 2; files.value.some((f) => f.name === unique); n++) unique = `${name} ${n}`;
  files.value.push({ name: unique, icon });
}

const folder = useTemplateRef("folder");
const rows = useTemplateRef<HTMLElement[]>("rows");

// The folder's menu: the empty space and everything without a menu of its own
useContextMenu(folder, () => [
  { label: "New folder", icon: "lucide:folder-plus", disabled: full.value, onClick: () => add("New folder", "lucide:folder") },
  {
    label: copied.value ? `Paste ${copied.value}` : "Paste",
    icon: "lucide:clipboard-paste",
    shortcut: "⌘V",
    disabled: !copied.value || full.value,
    onClick: () => add(`Copy of ${copied.value}`, files.value.find((f) => f.name === copied.value)?.icon ?? "lucide:file"),
  },
]);

// A closer menu wins: each row, with its icon and name
useContextMenu(rows, (row) => {
  const file = files.value.find((f) => f.name === row.dataset.file)!;
  return [
    { label: "Open", icon: "lucide:external-link", onClick: () => sonner.default(`Opening ${file.name}`) },
    { label: "Duplicate", icon: "lucide:copy-plus", disabled: full.value, onClick: () => add(`${file.name} copy`, file.icon) },
    { label: "Copy", icon: "lucide:copy", shortcut: "⌘C", onClick: () => (copied.value = file.name) },
    { divider: true },
    { label: "Delete", icon: "lucide:trash-2", danger: true, onClick: () => files.value.splice(files.value.indexOf(file), 1) },
  ];
});
</script>

<template>
  <div class="grid w-full max-w-md gap-2">
    <div ref="folder" class="flex min-h-64 flex-col gap-1 rounded-2xl border border-border p-2">
      <div
        v-for="file in files"
        :key="file.name"
        ref="rows"
        :data-file="file.name"
        class="flex items-center gap-3 rounded-xl px-3 py-2 text-sm hover:bg-muted"
      >
        <UiIcon :name="file.icon" class="size-4 text-theme" />
        <span class="flex-1 truncate">{{ file.name }}</span>
      </div>
    </div>
    <p class="text-xs text-theme tabular-nums">
      {{ files.length }} of {{ LIMIT }} items{{ copied ? ` · ${copied} copied` : "" }}
    </p>
  </div>
</template>
