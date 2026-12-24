<script setup lang="ts">
import { UiImage } from "@rosalana/ui";

const covers = [
  { src: "https://picsum.photos/id/180/640/360", alt: "Laptop with a notebook", note: "Available" },
  { src: "https://example.com/deleted.jpg", alt: "Office in Prague", note: "Failed to load" },
  { src: null, alt: "Mobile app", note: "Never uploaded" },
];
</script>

<template>
  <div class="grid w-full max-w-3xl gap-4 sm:grid-cols-3">
    <figure v-for="cover in covers" :key="cover.note" class="space-y-2">
      <UiImage :src="cover.src" :alt="cover.alt" class="aspect-video rounded-xl" />
      <figcaption class="text-sm text-theme">{{ cover.note }}</figcaption>
    </figure>
  </div>
</template>
