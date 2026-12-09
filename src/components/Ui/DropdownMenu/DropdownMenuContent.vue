<script setup lang="ts">
import type {
  DropdownMenuContentEmits,
  DropdownMenuContentProps,
} from "reka-ui";
import {
  DropdownMenuContent,
  DropdownMenuPortal,
  useForwardPropsEmits,
} from "reka-ui";
import { tv, type ClassValue } from "tailwind-variants";
import { AnimatePresence, motion } from "motion-v";

const dropdownMenuContent = tv({
  base: [
    "group z-50 min-w-[8rem] overflow-hidden",
    "rounded-lg border bg-background p-1.5 text-foreground",
    "shadow-[0_4px_16px_-4px,0_8px_32px_-8px] shadow-theme/15",
    "data-[side=bottom]:origin-top data-[side=bottom]:[--y-from:-10px]",
    "data-[side=top]:origin-bottom data-[side=top]:[--y-from:10px]",
    "data-[side=left]:origin-right data-[side=left]:[--x-from:10px]",
    "data-[side=right]:origin-left data-[side=right]:[--x-from:-10px]",
    // Clickable even when the page under it has its pointer events turned off by a scroll lock
    "pointer-events-auto data-[state=closed]:pointer-events-none",
  ],
});

interface Props extends DropdownMenuContentProps {
  class?: ClassValue;
}

const props = withDefaults(defineProps<Props>(), {
  sideOffset: 4,
});

const emit = defineEmits<DropdownMenuContentEmits>();

const forwarded = useForwardPropsEmits(props, emit);
</script>

<template>
  <DropdownMenuPortal>
    <AnimatePresence>
      <DropdownMenuContent
        data-slot="dropdown-menu-content"
        v-bind="forwarded"
        :class="dropdownMenuContent({ class: props.class })"
        as-child
      >
        <motion.div
          :initial="{
            opacity: 0,
            y: 'var(--y-from, 0)',
            x: 'var(--x-from, 0)',
            scale: 0.9,
          }"
          :animate="{ opacity: 1, y: 0, x: 0, scale: 1 }"
          :exit="{
            opacity: 0,
            y: 'var(--y-from, 0)',
            x: 'var(--x-from, 0)',
            scale: 0.9,
          }"
          :transition="{ type: 'spring', stiffness: 400, damping: 25 }"
        >
          <slot />
        </motion.div>
      </DropdownMenuContent>
    </AnimatePresence>
  </DropdownMenuPortal>
</template>
