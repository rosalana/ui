<script setup lang="ts">
import type { SelectTriggerProps } from "reka-ui";
import { injectSelectRootContext, SelectIcon, SelectTrigger, useForwardProps } from "reka-ui";
import { tv , type ClassValue } from "tailwind-variants";
import UiIcon from "../Icon/Icon.vue";

const selectTrigger = tv({
  base: [
    "cursor-pointer border border-border transition-all",
    "shadow-[0_2px_8px_-3px,0_4px_20px_-4px] shadow-muted/40",
    "hover:shadow-muted",
    "flex h-9 w-full items-center justify-between whitespace-nowrap rounded-xl bg-background text-foreground px-3 py-2 text-sm shadow-xs ring-offset-background placeholder:text-theme focus:outline-none focus:ring-1 focus:ring-ring disabled:cursor-not-allowed disabled:opacity-50 [&>span]:line-clamp-1",
    "active:scale-[0.99]",
    "hover:bg-muted",
  ],
});

interface Props extends SelectTriggerProps {
  class?: ClassValue;
}

const props = defineProps<Props>();
const forwarded = useForwardProps(props);

const root = injectSelectRootContext();

/**
 * reka-ui opens on a press of the trigger itself (or the keyboard). A click on a `<label for>`
 * only sends a `click` to the trigger, so it would focus it without opening: open it here.
 */
let pressed = false;

function onClick() {
  const fromLabel = !pressed;
  pressed = false;
  if (fromLabel && !root.open.value && !props.disabled && !root.disabled?.value) {
    root.onOpenChange(true);
  }
}
</script>

<template>
  <SelectTrigger
    data-slot="select-trigger"
    v-bind="forwarded"
    :class="[selectTrigger({ class: props.class })]"
    @pointerdown="pressed = true"
    @click="onClick"
  >
    <slot />
    <SelectIcon as-child>
      <UiIcon name="lucide:chevron-down" class="size-4 text-theme" />
    </SelectIcon>
  </SelectTrigger>
</template>
