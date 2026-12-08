<script setup lang="ts">
import type { MenubarSeparatorProps } from "reka-ui";
import { MenubarSeparator, useForwardProps } from "reka-ui";
import { tv , type ClassValue } from "tailwind-variants";

const menubarSeparator = tv({
  base: "-mx-1.5 my-1.5 h-px bg-border",
});

interface Props extends MenubarSeparatorProps {
  class?: ClassValue;
}

const props = defineProps<Props>();
const forwarded = useForwardProps(props);
</script>

<template>
  <MenubarSeparator
    data-slot="menubar-separator"
    v-bind="forwarded"
    :class="[menubarSeparator({ class: props.class })]"
  />
</template>
