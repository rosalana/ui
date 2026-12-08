<script setup lang="ts">
import type { CollapsibleRootEmits, CollapsibleRootProps } from "reka-ui";
import type { ClassValue } from "tailwind-variants";
import { CollapsibleRoot, useForwardPropsEmits } from "reka-ui";

interface Props extends CollapsibleRootProps {
  class?: ClassValue;
}

const props = defineProps<Props>();
const emit = defineEmits<CollapsibleRootEmits>();

const forwarded = useForwardPropsEmits(props, emit);
// The default slot gets { open }, so a label can follow the state without v-model.
</script>

<template>
  <CollapsibleRoot
    v-slot="slotProps"
    data-slot="collapsible"
    v-bind="forwarded"
    :class="props.class"
  >
    <slot v-bind="slotProps" />
  </CollapsibleRoot>
</template>
