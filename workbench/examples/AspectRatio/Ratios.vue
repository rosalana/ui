<script setup lang="ts">
import { UiAspectRatio } from "@rosalana/ui";

// The same photo in three ratios: object-cover crops it to fill each box
const ratios = [
  { label: "16 / 9", value: 16 / 9, class: "w-64" },
  { label: "4 / 3", value: 4 / 3, class: "w-48" },
  { label: "1 / 1", value: 1, class: "w-36" },
];
</script>

<template>
  <div class="flex flex-wrap items-end justify-center gap-6">
    <figure v-for="ratio in ratios" :key="ratio.label" :class="ratio.class" class="space-y-2">
      <UiAspectRatio :ratio="ratio.value" class="overflow-hidden rounded-xl bg-muted">
        <img
          src="https://picsum.photos/id/2/800/800"
          alt="A laptop and a cup of coffee on a wooden desk"
          class="size-full object-cover"
        />
      </UiAspectRatio>
      <figcaption class="text-center font-mono text-xs text-theme">{{ ratio.label }}</figcaption>
    </figure>
  </div>
</template>
