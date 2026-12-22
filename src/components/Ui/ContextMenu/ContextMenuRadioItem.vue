<script setup lang="ts">
import type { ContextMenuRadioItemProps } from "reka-ui";
import {
  ContextMenuItemIndicator,
  ContextMenuRadioItem,
  useForwardProps,
} from "reka-ui";
import { tv , type ClassValue } from "tailwind-variants";

const contextMenuRadioItem = tv({
  base: [
    "relative flex cursor-pointer select-none items-center gap-1",
    "rounded-lg py-1.5 pl-8 pr-2 text-sm outline-none border border-transparent",
    "transition-colors duration-150",
    "focus:bg-accent focus:border-border/40 focus:text-accent-foreground",
    "data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
    // The content of a closing menu keeps an inline pointer-events: auto, the items opt out
    "group-data-[state=closed]:pointer-events-none",
    "[&>[data-slot=icon]]:size-4 [&>[data-slot=icon]]:shrink-0",
  ],
});

interface Props extends ContextMenuRadioItemProps {
  class?: ClassValue;
}

const props = defineProps<Props>();
const forwarded = useForwardProps(props);
</script>

<template>
  <ContextMenuRadioItem
    data-slot="context-menu-radio-item"
    v-bind="forwarded"
    :class="[contextMenuRadioItem({ class: props.class })]"
  >
    <span class="absolute left-2 flex size-3.5 items-center justify-center">
      <ContextMenuItemIndicator>
        <span class="block size-2 rounded-full bg-current" />
      </ContextMenuItemIndicator>
    </span>
    <slot />
  </ContextMenuRadioItem>
</template>
