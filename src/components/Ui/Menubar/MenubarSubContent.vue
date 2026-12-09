<script setup lang="ts">
import type { MenubarSubContentProps } from "reka-ui";
import {
  MenubarPortal,
  MenubarSubContent,
  useForwardProps,
} from "reka-ui";
import { tv , type ClassValue } from "tailwind-variants";
import { AnimatePresence, motion } from "motion-v";

const menubarSubContent = tv({
  base: [
    "group z-50 min-w-[8rem] overflow-hidden",
    "rounded-lg border bg-background p-1.5 text-foreground",
    "shadow-[0_4px_16px_-4px,0_8px_32px_-8px] shadow-theme/15",
    "data-[side=bottom]:origin-top data-[side=bottom]:[--y-from:-10px]",
    "data-[side=top]:origin-bottom data-[side=top]:[--y-from:10px]",
    "data-[side=left]:origin-right data-[side=left]:[--x-from:10px]",
    "data-[side=right]:origin-left data-[side=right]:[--x-from:-10px]",
    "pointer-events-auto data-[state=closed]:pointer-events-none",
  ],
});

interface Props extends MenubarSubContentProps {
  class?: ClassValue;
}

const props = defineProps<Props>();
const forwarded = useForwardProps(props);
</script>

<template>
  <MenubarPortal>
    <AnimatePresence>
      <MenubarSubContent
        data-slot="menubar-sub-content"
        v-bind="forwarded"
        :class="[menubarSubContent({ class: props.class })]"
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
      </MenubarSubContent>
    </AnimatePresence>
  </MenubarPortal>
</template>
