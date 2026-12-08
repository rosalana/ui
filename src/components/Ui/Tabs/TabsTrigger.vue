<script setup lang="ts">
import type { TabsTriggerProps } from "reka-ui";
import { injectTabsRootContext, TabsTrigger, useForwardProps } from "reka-ui";
import { tv, type ClassValue } from "tailwind-variants";
import { computed } from "vue";
import { motion } from "motion-v";

const tabsTrigger = tv({
  base: [
    "group relative inline-flex cursor-pointer select-none items-center gap-2 whitespace-nowrap font-medium",
    "text-theme transition-colors duration-150 hover:text-foreground",
    "data-[state=active]:text-primary",
    "disabled:pointer-events-none disabled:opacity-50",
    "outline-none focus-visible:text-foreground",
    "[&_[data-slot=icon]]:size-4",
    "data-[orientation=horizontal]:justify-center data-[orientation=horizontal]:px-3 data-[orientation=horizontal]:pt-1.5 data-[orientation=horizontal]:pb-2.5",
    "data-[orientation=vertical]:justify-start data-[orientation=vertical]:py-1.5 data-[orientation=vertical]:pl-3.5 data-[orientation=vertical]:pr-3",
  ],
});

interface Props extends TabsTriggerProps {
  class?: ClassValue;
}

const props = defineProps<Props>();
const forwarded = useForwardProps(props);

const root = injectTabsRootContext();
const active = computed(() => root.modelValue.value === props.value);
const vertical = computed(() => root.orientation.value === "vertical");
</script>

<template>
  <TabsTrigger
    data-slot="tabs-trigger"
    v-bind="forwarded"
    :class="[tabsTrigger({ class: props.class })]"
  >
    <!-- Focus ring around the label, the indicator stays on the line -->
    <span
      aria-hidden="true"
      class="pointer-events-none absolute rounded-lg ring-ring/30 group-focus-visible:ring-2"
      :class="vertical ? 'inset-x-1 inset-y-0' : 'inset-x-0 top-0 bottom-1.5'"
    />
    <!-- One indicator that slides between the triggers of these tabs -->
    <motion.span
      v-if="active"
      :layout-id="`tabs-indicator-${root.baseId}`"
      aria-hidden="true"
      class="absolute rounded-full bg-primary"
      :class="vertical ? 'inset-y-0 -left-px w-0.5' : 'inset-x-2 -bottom-px h-0.5'"
      :transition="{ type: 'spring', stiffness: 400, damping: 30 }"
    />
    <slot />
  </TabsTrigger>
</template>
