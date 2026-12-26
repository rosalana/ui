<script setup lang="ts">
import type { ScrollAreaRootProps } from "reka-ui";
import {
  ScrollAreaCorner,
  ScrollAreaRoot,
  ScrollAreaScrollbar,
  ScrollAreaThumb,
  ScrollAreaViewport,
  useForwardProps,
} from "reka-ui";
import { computed, useTemplateRef } from "vue";
import { tv, type ClassValue } from "tailwind-variants";
import { useScrollFade } from "./fade";

const scrollArea = tv({
  base: "relative overflow-hidden",
});

// The edges fade where there is more to scroll to, see `useScrollFade`
const viewport = tv({
  base: [
    "h-full w-full rounded-[inherit] mask-intersect",
    "[mask-image:linear-gradient(to_bottom,transparent,#000_var(--fade-top,0px),#000_calc(100%-var(--fade-bottom,0px)),transparent),linear-gradient(to_right,transparent,#000_var(--fade-left,0px),#000_calc(100%-var(--fade-right,0px)),transparent)]",
  ],
});

const scrollbar = tv({
  base: [
    "flex touch-none select-none transition-colors",
    "data-[state=visible]:animate-in data-[state=visible]:fade-in-0 data-[state=hidden]:animate-out data-[state=hidden]:fade-out-0",
  ],
  variants: {
    orientation: {
      vertical: "h-full w-2.5 border-l border-l-transparent p-px",
      horizontal: "h-2.5 flex-col border-t border-t-transparent p-px",
    },
    // Still rendered, without its scrollbars the viewport would not scroll
    hidden: { true: "hidden" },
  },
});

const thumb = tv({
  base: "relative flex-1 rounded-full bg-border",
});

interface Props extends Omit<ScrollAreaRootProps, "type"> {
  /**
   * When the scrollbars show: only while scrolling, with the mouse over the area (`hover`), whenever
   * the content overflows (`auto`), `always`, or never (`none`), the area scrolls all the same.
   */
  type?: "scroll" | "hover" | "auto" | "always" | "none";
  class?: ClassValue;
  viewportClass?: ClassValue;
}

const props = withDefaults(defineProps<Props>(), { type: "scroll" });
const forwarded = useForwardProps(props);

const viewportRef = useTemplateRef("viewportRef");
const { updateFade } = useScrollFade(computed(() => viewportRef.value?.viewportElement));
</script>

<template>
  <ScrollAreaRoot
    data-slot="scroll-area"
    v-bind="forwarded"
    :type="type === 'none' ? 'scroll' : type"
    :class="[scrollArea({ class: props.class })]"
  >
    <ScrollAreaViewport
      ref="viewportRef"
      :class="viewport({ class: viewportClass })"
      @scroll.passive="updateFade"
    >
      <slot />
    </ScrollAreaViewport>
    <ScrollAreaScrollbar
      :class="scrollbar({ orientation: 'vertical', hidden: type === 'none' })"
      orientation="vertical"
    >
      <ScrollAreaThumb :class="thumb()" />
    </ScrollAreaScrollbar>
    <ScrollAreaScrollbar
      :class="scrollbar({ orientation: 'horizontal', hidden: type === 'none' })"
      orientation="horizontal"
    >
      <ScrollAreaThumb :class="thumb()" />
    </ScrollAreaScrollbar>
    <ScrollAreaCorner />
  </ScrollAreaRoot>
</template>
