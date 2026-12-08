<script setup lang="ts">
import type { AspectRatioProps } from "reka-ui";
import { AspectRatio, useForwardProps } from "reka-ui";
import { reactiveOmit } from "@vueuse/core";
import type { ClassValue } from "tailwind-variants";

interface Props extends AspectRatioProps {
  class?: ClassValue;
}

const props = defineProps<Props>();

defineSlots<{
  /** aspect is the height as a percentage of the width (56.25 for 16 / 9). */
  default?: (props: { aspect: number }) => any;
}>();

const delegated = reactiveOmit(props, "class");
const forwarded = useForwardProps(delegated);
</script>

<template>
  <AspectRatio
    v-slot="{ aspect }"
    data-slot="aspect-ratio"
    v-bind="forwarded"
    :class="props.class"
  >
    <slot :aspect="aspect" />
  </AspectRatio>
</template>
