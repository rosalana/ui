<script setup lang="ts">
import type { SplitterResizeHandleEmits, SplitterResizeHandleProps } from "reka-ui";
import { SplitterResizeHandle, useForwardPropsEmits } from "reka-ui";
import { reactiveOmit } from "@vueuse/core";
import { tv, type ClassValue } from "tailwind-variants";

const resizableHandle = tv({
  slots: {
    base: [
      "group relative flex shrink-0 items-center justify-center bg-border",
      "transition-colors duration-150 outline-none",
      // The line is 1px, the area to grab it is wider
      "after:absolute after:content-['']",
      "data-[orientation=horizontal]:w-px data-[orientation=horizontal]:cursor-col-resize",
      "data-[orientation=horizontal]:after:inset-y-0 data-[orientation=horizontal]:after:-inset-x-1.5",
      "data-[orientation=vertical]:h-px data-[orientation=vertical]:w-full data-[orientation=vertical]:cursor-row-resize",
      "data-[orientation=vertical]:after:inset-x-0 data-[orientation=vertical]:after:-inset-y-1.5",
      // Hovered, dragged or focused, the line takes the primary color. The hover color is mixed
      // with the background instead of transparent, so the line doesn't show through the grip.
      "data-[state=hover]:bg-[color-mix(in_oklab,var(--color-primary)_50%,var(--color-background))] data-[state=drag]:bg-primary focus-visible:bg-primary",
      "data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
    ],
    grip: [
      // shrink-0: the line is 1px wide and would squash it
      "z-10 shrink-0 rounded-full bg-border",
      "transition-all duration-200 ease-out",
      // An odd size around the 1px line, so it sits exactly in the middle
      "group-data-[orientation=horizontal]:h-6 group-data-[orientation=horizontal]:w-[7px]",
      "group-data-[orientation=vertical]:h-[7px] group-data-[orientation=vertical]:w-6",
      "group-data-[state=hover]:bg-[color-mix(in_oklab,var(--color-primary)_50%,var(--color-background))]",
      "group-data-[state=drag]:bg-primary group-data-[state=drag]:shadow-[0_2px_8px_-3px,0_4px_20px_-4px] group-data-[state=drag]:shadow-primary/40",
      "group-data-[orientation=horizontal]:group-data-[state=drag]:h-8 group-data-[orientation=vertical]:group-data-[state=drag]:w-8",
      "group-focus-visible:bg-primary",
    ],
  },
});

interface Props extends SplitterResizeHandleProps {
  class?: ClassValue;
  /** Shows a grip in the middle of the line. */
  withHandle?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  withHandle: false,
});
const emit = defineEmits<SplitterResizeHandleEmits>();

const delegated = reactiveOmit(props, "class", "withHandle");
const forwarded = useForwardPropsEmits(delegated, emit);

const styles = resizableHandle();
</script>

<template>
  <SplitterResizeHandle
    data-slot="resizable-handle"
    v-bind="forwarded"
    :class="styles.base({ class: props.class })"
  >
    <div v-if="withHandle" data-slot="resizable-grip" :class="styles.grip()" />
  </SplitterResizeHandle>
</template>
