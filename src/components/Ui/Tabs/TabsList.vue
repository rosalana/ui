<script setup lang="ts">
import type { TabsListProps } from "reka-ui";
import { TabsList, useForwardProps } from "reka-ui";
import { tv, type ClassValue } from "tailwind-variants";

const tabsList = tv({
  base: [
    "relative flex shrink-0 text-sm",
    // A line along the list, the indicator of the open tab slides on it
    "aria-[orientation=horizontal]:items-center aria-[orientation=horizontal]:gap-1 aria-[orientation=horizontal]:border-b",
    "aria-[orientation=vertical]:flex-col aria-[orientation=vertical]:border-l",
  ],
});

interface Props extends TabsListProps {
  class?: ClassValue;
}

const props = defineProps<Props>();
const forwarded = useForwardProps(props);
</script>

<template>
  <TabsList
    data-slot="tabs-list"
    v-bind="forwarded"
    :class="[tabsList({ class: props.class })]"
  >
    <slot />
  </TabsList>
</template>
