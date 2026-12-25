<script setup lang="ts">
import { provide } from "vue";
import { CAROUSEL_COPY } from "./context";

// Not exported. The slides of a two-slide loop once more, see `useLoopCopies`.
provide(CAROUSEL_COPY, true);
</script>

<template>
  <slot />
</template>
