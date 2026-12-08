<script setup lang="ts">
import { UiIcon } from "@rosalana/ui";
</script>

<template>
  <div class="flex flex-wrap items-end justify-center gap-6">
    <!-- without a size class the icon is 1em, as large as the text around it -->
    <span class="flex items-center gap-1 text-sm"><UiIcon name="lucide:star" /> Starred</span>
    <UiIcon name="lucide:star" class="size-4" />
    <UiIcon name="lucide:star" class="size-6" />
    <UiIcon name="lucide:star" class="size-8" />
    <!-- the color follows the text color -->
    <UiIcon name="lucide:star" class="size-10 text-amber-500" />
  </div>
</template>
