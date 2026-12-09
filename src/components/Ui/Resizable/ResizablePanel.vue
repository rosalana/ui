<script setup lang="ts">
import type { SplitterPanelEmits, SplitterPanelProps } from "reka-ui";
import { SplitterPanel, useForwardPropsEmits } from "reka-ui";
import { reactiveOmit } from "@vueuse/core";
import type { ClassValue } from "tailwind-variants";

interface Props extends SplitterPanelProps {
  class?: ClassValue;
}

const props = defineProps<Props>();
const emit = defineEmits<SplitterPanelEmits>();

const delegated = reactiveOmit(props, "class");
const forwarded = useForwardPropsEmits(delegated, emit);
</script>

<template>
  <SplitterPanel
    v-slot="slotProps"
    data-slot="resizable-panel"
    v-bind="forwarded"
    :class="props.class"
  >
    <slot v-bind="slotProps" />
  </SplitterPanel>
</template>
