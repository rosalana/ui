<script setup lang="ts">
import { tv , type ClassValue } from "tailwind-variants";

const sheetHeader = tv({
  base: "flex flex-col gap-1 pr-8",
});

interface Props {
  class?: ClassValue;
}

const props = defineProps<Props>();
</script>

<template>
  <div data-slot="sheet-header" :class="[sheetHeader({ class: props.class })]">
    <slot />
  </div>
</template>
