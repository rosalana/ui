<script setup lang="ts">
import { ref } from "vue";
import { UiButton, UiIcon, UiImage } from "@rosalana/ui";

const version = ref(1);
const preview = (report: string) =>
  `https://picsum.photos/seed/${report}-${version.value}/1600/900`;
</script>

<template>
  <div class="grid w-full max-w-2xl gap-4 sm:grid-cols-2">
    <UiImage
      :src="preview('revenue')"
      alt="Preview of the revenue report"
      class="aspect-video rounded-xl"
    />
    <UiImage
      :src="preview('costs')"
      alt="Preview of the costs report"
      class="aspect-video rounded-xl"
    >
      <template #loading>
        <UiIcon name="lucide:loader" class="size-6 animate-spin" />
      </template>
    </UiImage>
    <UiButton variant="outline" size="sm" @click="version++">Generate again</UiButton>
  </div>
</template>
