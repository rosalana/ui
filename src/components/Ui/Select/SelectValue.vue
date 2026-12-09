<script setup lang="ts">
import type { AcceptableValue, SelectValueProps } from "reka-ui";
import type { ClassValue } from "tailwind-variants";
import { SelectValue, useForwardProps } from "reka-ui";

interface Props extends SelectValueProps {
  class?: ClassValue;
}

const props = defineProps<Props>();
const forwarded = useForwardProps(props);

defineSlots<{
  default?: (props: { selectedLabel: string[]; modelValue: AcceptableValue | AcceptableValue[] | undefined }) => any;
}>();

/**
 * reka-ui reads the label from the rendered items. While the list closes, its items unmount a
 * frame before the hidden ones that keep the label mount, and the placeholder flashes in. The
 * last label stays until a new one is known; the placeholder only shows when nothing is picked.
 */
let lastLabel = "";

function isEmpty(value: unknown) {
  return value === undefined || value === null || value === "" || (Array.isArray(value) && value.length === 0);
}

function label(selectedLabel: string[], modelValue: unknown) {
  if (isEmpty(modelValue)) return (lastLabel = "");
  if (selectedLabel.length) lastLabel = selectedLabel.join(", ");
  return lastLabel;
}
</script>

<template>
  <SelectValue v-slot="{ selectedLabel, modelValue }" data-slot="select-value" v-bind="forwarded">
    <span
      class="data-placeholder:text-theme"
      :data-placeholder="label(selectedLabel, modelValue) ? undefined : ''"
    >
      <slot :selected-label="selectedLabel" :model-value="modelValue">
        {{ label(selectedLabel, modelValue) || props.placeholder }}
      </slot>
    </span>
  </SelectValue>
</template>
