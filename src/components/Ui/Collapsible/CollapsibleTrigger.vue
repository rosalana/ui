<script setup lang="ts">
import type { CollapsibleTriggerProps } from "reka-ui";
import { CollapsibleTrigger, injectCollapsibleRootContext, useForwardProps, useId } from "reka-ui";
import { tv, type ClassValue } from "tailwind-variants";
import { computed } from "vue";
import { motion } from "motion-v";
import UiIcon from "../Icon/Icon.vue";

const collapsibleTrigger = tv({
  base: [
    "group inline-flex cursor-pointer items-center gap-2 rounded-lg text-sm font-medium",
    "text-foreground transition-colors duration-150 hover:text-foreground/80",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/30",
    "disabled:pointer-events-none disabled:opacity-50",
  ],
});

interface Props extends CollapsibleTriggerProps {
  /** The chevron after the content. Not drawn with as-child, the child is the whole trigger. */
  chevron?: boolean;
  class?: ClassValue;
}

// With as-child the child (usually a UiButton) keeps its own look, only class is merged.
const props = withDefaults(defineProps<Props>(), { chevron: true });
const forwarded = useForwardProps(computed(() => {
  const { chevron: _chevron, class: _class, ...rest } = props;
  return rest;
}));

// aria-controls needs the id before the content sets it up, so whichever comes first creates it.
const root = injectCollapsibleRootContext();
root.contentId ||= useId(undefined, "reka-collapsible-content");
const open = computed(() => root.open.value);
</script>

<template>
  <CollapsibleTrigger
    data-slot="collapsible-trigger"
    v-bind="forwarded"
    :class="props.asChild ? props.class : collapsibleTrigger({ class: props.class })"
  >
    <slot :open="open" />
    <motion.span
      v-if="chevron && !props.asChild"
      data-slot="collapsible-chevron"
      :animate="{ rotate: open ? 180 : 0 }"
      :transition="{ type: 'spring', stiffness: 400, damping: 25 }"
      class="inline-flex shrink-0 text-theme"
    >
      <UiIcon name="lucide:chevron-down" class="size-4" />
    </motion.span>
  </CollapsibleTrigger>
</template>
