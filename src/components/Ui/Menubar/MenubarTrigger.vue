<script setup lang="ts">
import type { MenubarTriggerProps } from "reka-ui";
import { MenubarTrigger, useForwardProps } from "reka-ui";
import { tv, type ClassValue } from "tailwind-variants";

const menubarTrigger = tv({
  base: [
    "flex cursor-pointer select-none items-center gap-1.5",
    "rounded-lg px-3 py-1 text-sm font-medium outline-none border border-transparent",
    "transition-colors duration-150",
    "hover:bg-accent focus:bg-accent focus:border-border/40",
    "data-[state=open]:bg-accent data-[state=open]:border-border/40",
    "data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
  ],
});

interface Props extends MenubarTriggerProps {
  class?: ClassValue;
}

const props = defineProps<Props>();
const forwarded = useForwardProps(props);
</script>

<template>
  <MenubarTrigger
    data-slot="menubar-trigger"
    v-bind="forwarded"
    :class="[menubarTrigger({ class: props.class })]"
  >
    <slot />
  </MenubarTrigger>
</template>
