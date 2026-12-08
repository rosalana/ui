<script setup lang="ts">
import type { TabsContentProps } from "reka-ui";
import { TabsContent, useForwardProps } from "reka-ui";
import { tv, type ClassValue } from "tailwind-variants";
import { motion } from "motion-v";

const tabsContent = tv({
  base: [
    "min-w-0 flex-1 rounded-lg",
    "outline-none focus-visible:ring-2 focus-visible:ring-ring/30 focus-visible:ring-offset-2 focus-visible:ring-offset-background",
  ],
});

interface Props extends TabsContentProps {
  class?: ClassValue;
}

const props = defineProps<Props>();
const forwarded = useForwardProps(props);
</script>

<template>
  <TabsContent
    data-slot="tabs-content"
    v-bind="forwarded"
    :class="[tabsContent({ class: props.class })]"
    as-child
  >
    <!-- The opened panel eases in -->
    <motion.div
      :initial="{ opacity: 0, y: 4 }"
      :animate="{ opacity: 1, y: 0 }"
      :transition="{ type: 'spring', stiffness: 400, damping: 30 }"
    >
      <slot />
    </motion.div>
  </TabsContent>
</template>
