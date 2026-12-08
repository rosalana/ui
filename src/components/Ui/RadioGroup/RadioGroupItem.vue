<script setup lang="ts">
import type { RadioGroupItemProps } from "reka-ui";
import { RadioGroupItem, useForwardProps } from "reka-ui";
import { tv , type ClassValue } from "tailwind-variants";
import { motion } from "motion-v";

const radioGroupItem = tv({
  base: [
    "peer relative cursor-pointer inline-flex items-center justify-center size-4.5 shrink-0 rounded-full border border-border focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50",
    "shadow-[0_2px_4px_-3px,0_4px_10px_-4px] shadow-black/15",
    "hover:shadow-primary hover:border-primary/30",
    "data-[state=checked]:border-primary data-[state=checked]:shadow-primary",
    "transition-all duration-150",
    "active:scale-[0.90]",
  ],
});

interface Props extends RadioGroupItemProps {
  class?: ClassValue;
}

const props = defineProps<Props>();
const forwarded = useForwardProps(props);
</script>

<template>
  <RadioGroupItem
    v-slot="{ checked }"
    data-slot="radio-group-item"
    v-bind="forwarded"
    :class="[radioGroupItem({ class: props.class })]"
  >
    <!-- The fill grows out from the center first, then the dot pops in;
         unchecking runs it backwards. -->
    <motion.span
      aria-hidden="true"
      class="absolute -inset-px rounded-full bg-primary"
      :initial="false"
      :animate="checked ? { scale: 1, opacity: 1 } : { scale: 0.4, opacity: 0 }"
      :transition="{ type: 'spring', stiffness: 500, damping: 30, delay: checked ? 0 : 0.08 }"
    />
    <motion.span
      data-slot="radio-group-indicator"
      aria-hidden="true"
      class="relative block size-2 rounded-full bg-primary-foreground"
      :initial="false"
      :animate="checked ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }"
      :transition="{ type: 'spring', stiffness: 600, damping: 28, delay: checked ? 0.1 : 0 }"
    />
  </RadioGroupItem>
</template>
