<script setup lang="ts">
import type { SplitterGroupEmits, SplitterGroupProps } from "reka-ui";
import { SplitterGroup, useForwardPropsEmits } from "reka-ui";
import { reactiveOmit } from "@vueuse/core";
import { tv, type ClassValue } from "tailwind-variants";

const resizablePanelGroup = tv({
  base: "flex size-full data-[orientation=vertical]:flex-col",
});

interface Props extends SplitterGroupProps {
  class?: ClassValue;
}

const props = defineProps<Props>();
const emit = defineEmits<SplitterGroupEmits>();

const delegated = reactiveOmit(props, "class");
const forwarded = useForwardPropsEmits(delegated, emit);
</script>

<template>
  <SplitterGroup
    v-slot="slotProps"
    data-slot="resizable-panel-group"
    v-bind="forwarded"
    :class="[resizablePanelGroup({ class: props.class })]"
  >
    <slot v-bind="slotProps" />
  </SplitterGroup>
</template>
