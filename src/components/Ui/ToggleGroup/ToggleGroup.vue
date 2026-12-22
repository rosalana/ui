<script setup lang="ts">
import type { ToggleGroupRootEmits, ToggleGroupRootProps } from "reka-ui";
import { reactiveOmit } from "@vueuse/core";
import { ToggleGroupRoot, useForwardPropsEmits } from "reka-ui";
import { tv, type VariantProps , type ClassValue } from "tailwind-variants";
import { provide, toRef } from "vue";

const toggleGroup = tv({
  base: "flex items-center justify-center gap-1",
  variants: {
    // The block reacts to a press as a whole, the glow stays on the pressed item
    joined: {
      true: [
        "w-fit items-stretch gap-0 rounded-lg transition-all duration-200 ease-out",
        "has-[[data-slot=toggle-group-item]:active]:scale-[0.97]",
      ],
    },
    variant: { default: "", destructive: "", secondary: "", outline: "", ghost: "" },
    size: { default: "", sm: "", xs: "", lg: "", icon: "", "icon-sm": "" },
    orientation: { horizontal: "", vertical: "" },
  },
  compoundVariants: [
    { joined: true, orientation: "vertical", class: "flex-col" },
    { joined: true, size: "xs", class: "rounded-md" },
    { joined: true, size: "lg", class: "rounded-xl" },
    {
      joined: true,
      variant: "outline",
      class: "shadow-[0_2px_8px_-3px,0_4px_20px_-4px] shadow-muted/40 hover:shadow-muted",
    },
  ],
});

type ToggleVariants = VariantProps<typeof toggleGroup>;

interface Props extends ToggleGroupRootProps {
  variant?: "default" | "destructive" | "secondary" | "outline" | "ghost";
  size?: "default" | "sm" | "xs" | "lg" | "icon" | "icon-sm";
  /** Connects the items into one block without gaps between them. */
  joined?: boolean;
  class?: ClassValue;
}

const props = withDefaults(defineProps<Props>(), {
  variant: "default",
  size: "default",
  joined: false,
});

const emit = defineEmits<ToggleGroupRootEmits>();

const forwarded = useForwardPropsEmits(reactiveOmit(props, "joined"), emit);

provide("toggleGroupVariant", props.variant);
provide("toggleGroupSize", props.size);
provide("toggleGroupJoined", toRef(props, "joined"));
provide("toggleGroupOrientation", toRef(props, "orientation"));
</script>

<template>
  <ToggleGroupRoot
    data-slot="toggle-group"
    v-bind="forwarded"
    :class="[toggleGroup({ joined, orientation, variant, size, class: props.class })]"
  >
    <slot />
  </ToggleGroupRoot>
</template>
