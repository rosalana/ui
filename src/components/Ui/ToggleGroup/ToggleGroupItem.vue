<script setup lang="ts">
import type { ToggleGroupItemProps } from "reka-ui";
import { reactiveOmit } from "@vueuse/core";
import { Primitive, ToggleGroupItem, useForwardProps } from "reka-ui";
import { tv, type VariantProps , type ClassValue } from "tailwind-variants";
import { inject, ref, type Ref } from "vue";

import Tooltip from "../Tooltip/Tooltip.vue";
import TooltipContent, { type TooltipContentVariants } from "../Tooltip/TooltipContent.vue";
import TooltipTrigger from "../Tooltip/TooltipTrigger.vue";

// The root is the tooltip, attributes like aria-label go to the toggle itself
defineOptions({ inheritAttrs: false });

const toggleGroupItem = tv({
  base: [
    "cursor-pointer inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium",
    "rounded-lg border border-transparent",
    "transition-all duration-200 ease-out",
    "disabled:pointer-events-none disabled:opacity-50",
    "[&_[data-slot=icon]]:pointer-events-none [&_[data-slot=icon]:not([class*='size-'])]:size-4 [&_[data-slot=icon]]:shrink-0",
    "outline-none focus-visible:ring-2 focus-visible:ring-ring/30 focus-visible:ring-offset-2 focus-visible:ring-offset-background",
    "active:scale-[0.97]",
  ],
  variants: {
    variant: {
      // Off like the ghost UiButton, pressed like the UiButton variant of the same name
      default: [
        "bg-transparent text-foreground",
        "data-[state=off]:hover:bg-muted data-[state=off]:hover:border-border/40",
        "data-[state=on]:bg-primary data-[state=on]:text-primary-foreground",
        "data-[state=on]:shadow-[0_2px_8px_-3px,0_4px_20px_-4px] data-[state=on]:shadow-primary/40",
        "data-[state=on]:hover:shadow-primary data-[state=on]:hover:brightness-105",
      ],
      destructive: [
        "bg-transparent text-foreground",
        "data-[state=off]:hover:bg-muted data-[state=off]:hover:border-border/40",
        "data-[state=on]:bg-destructive data-[state=on]:text-white",
        "data-[state=on]:shadow-[0_2px_8px_-3px,0_4px_20px_-4px] data-[state=on]:shadow-destructive/40",
        "data-[state=on]:hover:shadow-destructive data-[state=on]:hover:brightness-105",
        "focus-visible:ring-destructive/30",
      ],
      secondary: [
        "bg-transparent text-foreground",
        "data-[state=off]:hover:bg-muted data-[state=off]:hover:border-border/40",
        "data-[state=on]:bg-secondary data-[state=on]:text-secondary-foreground",
        "data-[state=on]:shadow-[0_2px_8px_-3px,0_4px_20px_-4px] data-[state=on]:shadow-secondary/40",
        "data-[state=on]:hover:shadow-secondary",
      ],
      // Off like the outline UiButton, pressed keeps its hover look
      outline: [
        "bg-background text-foreground border-border",
        "shadow-[0_2px_8px_-3px,0_4px_20px_-4px] shadow-muted/40",
        "hover:bg-muted hover:shadow-muted",
        "data-[state=on]:bg-muted data-[state=on]:border-theme/20 data-[state=on]:shadow-muted",
      ],
      // Off like the ghost UiButton, pressed keeps its hover look
      ghost: [
        "bg-transparent text-foreground",
        "hover:bg-muted hover:border-border/40",
        "data-[state=on]:bg-muted data-[state=on]:border-border/40",
      ],
    },
    // Same sizes as UiButton
    size: {
      default: "h-9 px-5 py-2 has-[>[data-slot=icon]]:px-4",
      sm: "h-8 rounded-lg gap-1.5 px-3.5 has-[>[data-slot=icon]]:px-2.5 text-xs",
      xs: "h-7 rounded-md gap-1 px-2 has-[>[data-slot=icon]]:px-1.5 text-xs",
      lg: "h-12 rounded-xl px-7 has-[>[data-slot=icon]]:px-5 text-base",
      icon: "size-9",
      "icon-sm": "size-8 rounded-lg",
    },
    // One block: neighbours share a border, only the outer corners stay rounded
    joined: {
      true: [
        "relative rounded-none border-border shadow-none active:scale-100",
        "hover:border-border data-[state=off]:hover:border-border",
        "data-[state=on]:z-1 focus-visible:z-10",
      ],
    },
    orientation: { horizontal: "", vertical: "" },
  },
  compoundVariants: [
    {
      joined: true,
      orientation: "horizontal",
      class: "not-first:-ms-px first:rounded-s-lg last:rounded-e-lg",
    },
    {
      joined: true,
      orientation: "vertical",
      class: "not-first:-mt-px first:rounded-t-lg last:rounded-b-lg",
    },
    {
      joined: true,
      orientation: "horizontal",
      size: "xs",
      class: "first:rounded-s-md last:rounded-e-md",
    },
    {
      joined: true,
      orientation: "vertical",
      size: "xs",
      class: "first:rounded-t-md last:rounded-b-md",
    },
    {
      joined: true,
      orientation: "horizontal",
      size: "lg",
      class: "first:rounded-s-xl last:rounded-e-xl",
    },
    {
      joined: true,
      orientation: "vertical",
      size: "lg",
      class: "first:rounded-t-xl last:rounded-b-xl",
    },
    {
      joined: true,
      variant: ["default", "destructive", "secondary"],
      class: "data-[state=on]:border-transparent data-[state=on]:hover:border-transparent",
    },
    // Pressed neighbours of a solid color still need a line between them
    {
      joined: true,
      orientation: "horizontal",
      variant: ["default", "destructive", "secondary"],
      class: "[[data-state=on]+&[data-state=on]]:border-s-current/25",
    },
    {
      joined: true,
      orientation: "vertical",
      variant: ["default", "destructive", "secondary"],
      class: "[[data-state=on]+&[data-state=on]]:border-t-current/25",
    },
    {
      joined: true,
      variant: "ghost",
      class: "data-[state=on]:border-border",
    },
  ],
  defaultVariants: {
    variant: "default",
    size: "default",
  },
});

type ToggleGroupItemVariants = VariantProps<typeof toggleGroupItem>;

interface Props extends ToggleGroupItemProps {
  variant?: ToggleGroupItemVariants["variant"];
  size?: ToggleGroupItemVariants["size"];
  class?: ClassValue;
  /** A short hint shown on hover and focus. */
  tooltip?: string | null;
  tooltipVariant?: TooltipContentVariants["variant"];
}

const props = defineProps<Props>();
const forwarded = useForwardProps(reactiveOmit(props, "asChild", "tooltip", "tooltipVariant"));

const variant = inject<ToggleGroupItemVariants["variant"]>(
  "toggleGroupVariant",
  props.variant ?? "default",
);
const size = inject<ToggleGroupItemVariants["size"]>(
  "toggleGroupSize",
  props.size ?? "default",
);
const joined = inject<Ref<boolean>>("toggleGroupJoined", ref(false));
const orientation = inject<Ref<"horizontal" | "vertical" | undefined>>(
  "toggleGroupOrientation",
  ref(undefined),
);
</script>

<template>
  <Tooltip :disabled="!tooltip">
    <!-- The trigger sets a data-state of its own, the button keeps the one of the toggle -->
    <ToggleGroupItem
      v-slot="{ state }"
      data-slot="toggle-group-item"
      v-bind="{ ...forwarded, ...$attrs }"
      as-child
      :class="[
        toggleGroupItem({
          variant,
          size,
          joined,
          orientation: orientation ?? 'horizontal',
          class: props.class,
        }),
      ]"
    >
      <TooltipTrigger as-child>
        <Primitive :as="as ?? 'button'" :as-child="asChild" :data-state="state">
          <slot />
        </Primitive>
      </TooltipTrigger>
    </ToggleGroupItem>
    <TooltipContent v-if="tooltip" :variant="tooltipVariant ?? 'default'" class="max-w-72">
      {{ tooltip }}
    </TooltipContent>
  </Tooltip>
</template>
