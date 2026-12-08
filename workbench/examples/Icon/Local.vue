<script setup lang="ts">
import { UiIcon } from "@rosalana/ui";

// logo.svg and integration.svg, registered once in createRosalanaApp:
// icons: [createIconCollection("app", import.meta.glob("./icons/*.svg", { query: "?raw", import: "default", eager: true }))]
</script>

<template>
  <div class="flex flex-wrap items-center justify-center gap-6">
    <UiIcon name="app:logo" class="size-8 text-primary" />
    <UiIcon name="app:integration" class="size-8" />
  </div>
</template>
