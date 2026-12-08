<script setup lang="ts">
import type { TabsRootEmits, TabsRootProps } from "reka-ui";
import { TabsRoot, useForwardPropsEmits } from "reka-ui";
import { tv, type ClassValue } from "tailwind-variants";

const tabs = tv({
  // Vertical tabs put the list next to the panels by themselves
  base: "flex flex-col gap-4 data-[orientation=vertical]:flex-row data-[orientation=vertical]:items-start data-[orientation=vertical]:gap-6",
});

interface Props extends TabsRootProps {
  class?: ClassValue;
}

const props = defineProps<Props>();
const emit = defineEmits<TabsRootEmits>();

const forwarded = useForwardPropsEmits(props, emit);
</script>

<template>
  <TabsRoot
    data-slot="tabs"
    v-bind="forwarded"
    :class="[tabs({ class: props.class })]"
  >
    <slot />
  </TabsRoot>
</template>
