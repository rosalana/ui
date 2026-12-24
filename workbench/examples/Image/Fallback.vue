<script setup lang="ts">
import { UiImage, UiImageFallback } from "@rosalana/ui";
</script>

<template>
  <div class="grid w-full max-w-3xl gap-4 sm:grid-cols-3">
    <UiImage
      src="https://example.com/deleted.jpg"
      fallback-src="https://picsum.photos/id/48/640/360"
      alt="Project cover"
      class="aspect-video rounded-xl"
    />
    <UiImage :src="null" alt="Invoice preview" class="aspect-video rounded-xl">
      <template #fallback>
        <UiImageFallback icon="lucide:file-text">No preview</UiImageFallback>
      </template>
    </UiImage>
    <UiImage :src="null" alt="Marketing" class="aspect-video rounded-xl">
      <template #fallback>
        <span class="grid size-full place-items-center bg-primary text-primary-foreground">
          Marketing
        </span>
      </template>
    </UiImage>
  </div>
</template>
