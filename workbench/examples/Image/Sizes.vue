<script setup lang="ts">
import { UiImage } from "@rosalana/ui";

const sizes = ["size-6 rounded-md", "size-10 rounded-lg", "size-20 rounded-xl", "h-32 w-48 rounded-2xl"];
</script>

<template>
  <div class="grid gap-4">
    <div class="flex items-end gap-4">
      <UiImage
        v-for="size in sizes"
        :key="size"
        src="https://picsum.photos/id/20/400/300"
        alt="Desk with a notebook"
        :class="size"
      />
    </div>
    <div class="flex items-end gap-4">
      <UiImage v-for="size in sizes" :key="size" :src="null" alt="Desk with a notebook" :class="size" />
    </div>
  </div>
</template>
