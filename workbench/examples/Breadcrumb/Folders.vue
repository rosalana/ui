<script setup lang="ts">
import { computed, ref } from "vue";
import { UiBreadcrumb, UiIcon, type Crumb } from "@rosalana/ui";

type Folder = { name: string; folders?: Folder[]; files?: string[] };

const drive: Folder = {
  name: "My drive",
  folders: [
    {
      name: "Marketing",
      folders: [
        {
          name: "Campaigns",
          folders: [{ name: "Spring launch", files: ["Brief.pdf", "Banner.png", "Copy.docx"] }],
          files: ["Budget.xlsx"],
        },
        { name: "Brand", files: ["Logo.svg", "Colors.pdf"] },
      ],
    },
    { name: "Finance", files: ["Q1 report.pdf", "Invoices.xlsx"] },
  ],
  files: ["Notes.txt"],
};

// The open folder and the ones above it
const path = ref<Folder[]>([drive]);
const current = computed(() => path.value[path.value.length - 1]);

const crumbs = computed<Crumb[]>(() =>
  path.value.map((folder, index) => ({
    label: folder.name,
    icon: index === 0 ? "lucide:hard-drive" : undefined,
  })),
);

function open(folder: Folder) {
  path.value = [...path.value, folder];
}

// A picked level closes the folders below it
function select(_: Crumb, index: number) {
  path.value = path.value.slice(0, index + 1);
}
</script>

<template>
  <div class="w-full max-w-md rounded-2xl border bg-background p-2">
    <UiBreadcrumb :items="crumbs" :max="3" class="border-b px-1 pb-2" @select="select" />
    <ul class="grid gap-0.5 pt-2">
      <li v-for="folder in current.folders" :key="folder.name">
        <button
          class="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-sm transition-colors hover:bg-muted"
          @click="open(folder)"
        >
          <UiIcon name="lucide:folder" class="size-4 text-primary" />
          {{ folder.name }}
          <UiIcon name="lucide:chevron-right" class="ml-auto size-4 text-theme" />
        </button>
      </li>
      <li
        v-for="file in current.files"
        :key="file"
        class="flex items-center gap-3 px-3 py-2 text-sm text-theme"
      >
        <UiIcon name="lucide:file" class="size-4" />
        {{ file }}
      </li>
    </ul>
  </div>
</template>
