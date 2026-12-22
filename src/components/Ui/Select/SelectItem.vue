<script setup lang="ts">
import type { SelectItemProps } from "reka-ui";
import {
  SelectItem,
  SelectItemIndicator,
  SelectItemText,
  useForwardProps,
} from "reka-ui";
import { tv , type ClassValue } from "tailwind-variants";
import UiIcon from "../Icon/Icon.vue";

const selectItem = tv({
  base: [
    "relative flex cursor-pointer select-none items-center gap-2",
    // The border takes a pixel of the padding, so the item keeps its size
    "rounded-lg px-2.25 py-1.75 text-sm outline-none border border-transparent",
    "transition-colors duration-150",
    "focus:bg-accent focus:border-border/40 focus:text-accent-foreground",
    "data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
    "[&>[data-slot=icon]]:size-4 [&>[data-slot=icon]]:shrink-0",
    "group-data-[state=closed]:pointer-events-none",
  ],
});

interface Props extends SelectItemProps {
  class?: ClassValue;
}

const props = defineProps<Props>();
const forwarded = useForwardProps(props);
</script>

<template>
  <SelectItem
    data-slot="select-item"
    v-bind="forwarded"
    :class="[selectItem({ class: props.class })]"
  >
    <!-- Hidden while the list closes, or the check would jump to the new item during the exit -->
    <span class="absolute right-1.75 flex size-3.5 items-center justify-center group-data-[state=closed]:invisible">
      <SelectItemIndicator>
        <UiIcon name="lucide:check" class="size-4" />
      </SelectItemIndicator>
    </span>
    <SelectItemText>
      <slot />
    </SelectItemText>
  </SelectItem>
</template>
