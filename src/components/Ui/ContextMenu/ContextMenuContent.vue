<script setup lang="ts">
import type {
  ContextMenuContentEmits,
  ContextMenuContentProps,
} from "reka-ui";
import {
  ContextMenuContent,
  ContextMenuPortal,
  useForwardPropsEmits,
} from "reka-ui";
import { tv, type ClassValue } from "tailwind-variants";
import { AnimatePresence, motion } from "motion-v";

const contextMenuContent = tv({
  base: [
    "group z-50 min-w-[8rem] overflow-hidden",
    "rounded-lg border bg-background p-1.5 text-foreground",
    "shadow-[0_4px_16px_-4px,0_8px_32px_-8px] shadow-theme/15",
    // Opens at the pointer, so it grows out of the spot that was clicked
    "origin-(--reka-context-menu-content-transform-origin)",
    // Clickable even when the page under it has its pointer events turned off by a scroll lock
    "pointer-events-auto data-[state=closed]:pointer-events-none",
  ],
});

interface Props extends ContextMenuContentProps {
  class?: ClassValue;
}

const props = defineProps<Props>();

const emit = defineEmits<ContextMenuContentEmits>();

const forwarded = useForwardPropsEmits(props, emit);
</script>

<template>
  <ContextMenuPortal>
    <AnimatePresence>
      <ContextMenuContent
        data-slot="context-menu-content"
        v-bind="forwarded"
        :class="contextMenuContent({ class: props.class })"
        as-child
      >
        <motion.div
          :initial="{ opacity: 0, scale: 0.9 }"
          :animate="{ opacity: 1, scale: 1 }"
          :exit="{ opacity: 0, scale: 0.9 }"
          :transition="{ type: 'spring', stiffness: 400, damping: 25 }"
        >
          <slot />
        </motion.div>
      </ContextMenuContent>
    </AnimatePresence>
  </ContextMenuPortal>
</template>
