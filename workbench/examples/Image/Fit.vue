<script setup lang="ts">
import { UiImage } from "@rosalana/ui";
</script>

<template>
  <div class="flex flex-wrap gap-4">
    <UiImage
      src="https://picsum.photos/id/1076/400/600"
      alt="Glass front of the building, cropped"
      class="h-40 w-56 rounded-xl border"
    />
    <UiImage
      src="https://picsum.photos/id/1076/400/600"
      alt="Glass front of the building, whole"
      class="object-contain h-40 w-56 rounded-xl border"
    />
    <UiImage
      src="https://picsum.photos/id/1076/400/600"
      alt="Top of the building"
      class="size-40 rounded-full object-top"
    />
  </div>
</template>
