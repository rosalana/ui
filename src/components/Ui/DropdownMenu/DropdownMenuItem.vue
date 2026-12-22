<script setup lang="ts">
import type { DropdownMenuItemEmits, DropdownMenuItemProps } from "reka-ui";
import { DropdownMenuItem, useForwardPropsEmits } from "reka-ui";
import { tv, type VariantProps, type ClassValue } from "tailwind-variants";

const dropdownMenuItem = tv({
  base: [
    "relative flex cursor-pointer select-none items-center gap-1",
    "rounded-lg px-2 py-1.5 text-sm outline-none border border-transparent",
    "transition-colors duration-150",
    "focus:bg-accent focus:border-border/40 focus:text-accent-foreground",
    "data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
    // The content of a closing menu keeps an inline pointer-events: auto, the items opt out
    "group-data-[state=closed]:pointer-events-none",
    "[&>[data-slot=icon]]:size-4 [&>[data-slot=icon]]:shrink-0",
  ],
  variants: {
    variant: {
      default: "",
      // Tinted all the way, the border included, so it reads as the same hover
      destructive: [
        "text-destructive",
        "focus:bg-destructive/10 focus:border-destructive/20 focus:text-destructive",
      ],
    },
    inset: {
      true: "pl-8",
    },
  },
  defaultVariants: {
    variant: "default",
  },
});

type DropdownMenuItemVariants = VariantProps<typeof dropdownMenuItem>;

interface Props extends DropdownMenuItemProps {
  class?: ClassValue;
  variant?: DropdownMenuItemVariants["variant"];
  inset?: DropdownMenuItemVariants["inset"];
}

const props = defineProps<Props>();
const emit = defineEmits<DropdownMenuItemEmits>();
const forwarded = useForwardPropsEmits(props, emit);
</script>

<template>
  <DropdownMenuItem
    data-slot="dropdown-menu-item"
    v-bind="forwarded"
    :class="[dropdownMenuItem({ variant, inset, class: props.class })]"
  >
    <slot />
  </DropdownMenuItem>
</template>
