<script setup lang="ts">
import { tv , type ClassValue } from "tailwind-variants";

const dropdownMenuShortcut = tv({
  base: "ml-auto pl-4 text-xs tracking-widest opacity-60",
});

interface Props {
  class?: ClassValue;
}

const props = defineProps<Props>();
</script>

<template>
  <span
    data-slot="dropdown-menu-shortcut"
    :class="[dropdownMenuShortcut({ class: props.class })]"
  >
    <slot />
  </span>
</template>
