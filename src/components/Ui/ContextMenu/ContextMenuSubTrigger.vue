<script setup lang="ts">
import type { ContextMenuSubTriggerProps } from "reka-ui";
import { ContextMenuSubTrigger, useForwardProps } from "reka-ui";
import { tv, type VariantProps , type ClassValue } from "tailwind-variants";
import UiIcon from "../Icon/Icon.vue";

const contextMenuSubTrigger = tv({
  base: [
    "flex cursor-default select-none items-center gap-1",
    "rounded-lg px-2 py-1.5 text-sm outline-none border border-transparent",
    "transition-colors duration-150",
    "focus:bg-accent focus:border-border/40 data-[state=open]:bg-accent data-[state=open]:border-border/40",
    "data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
    // The content of a closing menu keeps an inline pointer-events: auto, the items opt out
    "group-data-[state=closed]:pointer-events-none",
    "[&_[data-slot=icon]]:pointer-events-none [&_[data-slot=icon]]:size-4 [&_[data-slot=icon]]:shrink-0",
  ],
  variants: {
    inset: {
      true: "pl-8",
    },
  },
});

type ContextMenuSubTriggerVariants = VariantProps<
  typeof contextMenuSubTrigger
>;

interface Props extends ContextMenuSubTriggerProps {
  class?: ClassValue;
  inset?: ContextMenuSubTriggerVariants["inset"];
}

const props = defineProps<Props>();
const forwarded = useForwardProps(props);
</script>

<template>
  <ContextMenuSubTrigger
    data-slot="context-menu-sub-trigger"
    v-bind="forwarded"
    :class="[contextMenuSubTrigger({ inset, class: props.class })]"
  >
    <slot />
    <UiIcon name="lucide:chevron-right" class="ml-auto" />
  </ContextMenuSubTrigger>
</template>
