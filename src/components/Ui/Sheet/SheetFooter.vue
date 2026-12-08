<script setup lang="ts">
import { tv , type ClassValue } from "tailwind-variants";

const sheetFooter = tv({
  base: [
    "sticky bottom-0 -mx-6 -mb-6 mt-auto",
    "flex items-center justify-end gap-2",
    "border-t bg-background px-6 py-4",
  ],
});

interface Props {
  class?: ClassValue;
}

const props = defineProps<Props>();
</script>

<template>
  <div data-slot="sheet-footer" :class="[sheetFooter({ class: props.class })]">
    <slot />
  </div>
</template>
