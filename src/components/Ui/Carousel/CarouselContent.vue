<script setup lang="ts">
import { CarouselContent, CarouselViewport, injectCarouselRootContext } from "reka-ui";
import { computed, inject, useTemplateRef } from "vue";
import { tv, type ClassValue } from "tailwind-variants";
import CarouselCopies from "./CarouselCopies.vue";
import { CAROUSEL_COPIES, CAROUSEL_FIT, CAROUSEL_GESTURES } from "./context";
import { useLoopCopies } from "./copies";
import { useFittedOverlay } from "./fit";
import { useCarouselGlide } from "./glide";

const carouselContent = tv({
  slots: {
    // Clips the slides into the same round corners they have, so none has a sharp edge on its way.
    // With overflow-visible the clip is off and the room for the shadows below shows.
    root: [
      "relative min-w-0 overflow-hidden rounded-xl",
      "has-[>[data-slot=carousel-viewport]:focus-visible]:ring-2 has-[>[data-slot=carousel-viewport]:focus-visible]:ring-ring/30",
      "has-[>[data-slot=carousel-viewport]:focus-visible]:ring-offset-2 has-[>[data-slot=carousel-viewport]:focus-visible]:ring-offset-background",
    ],
    // The padding is room for the soft shadows and focus rings of the slides, the margin takes it
    // back. box-content, so the height reka-ui sets with auto-height is the one of the slide,
    // also in an app with a box-sizing reset of its own.
    viewport: "box-content! outline-none data-gliding:snap-none!",
    track: "",
    overlay: "pointer-events-none absolute inset-0 z-10",
  },
  variants: {
    orientation: {
      horizontal: { viewport: "-my-3 py-3", track: "-ms-(--carousel-gap)" },
      vertical: {
        root: "flex-1 self-stretch",
        viewport: "-mx-3 h-full px-3",
        track: "-mt-(--carousel-gap) h-[calc(100%+var(--carousel-gap))]",
      },
    },
    // The browser would jump to the nearest slide every time auto-scroll stops
    flowing: { true: { viewport: "snap-none!" } },
    // reka-ui closes the scroll together with dragging. Opened again, but not for a finger.
    scrollOnly: { true: "" },
    grab: {
      true: { viewport: "cursor-grab data-dragging:cursor-grabbing" },
    },
  },
  compoundVariants: [
    {
      scrollOnly: true,
      orientation: "horizontal",
      class: { viewport: "touch-pan-y overflow-x-auto!" },
    },
    {
      scrollOnly: true,
      orientation: "vertical",
      class: { viewport: "touch-pan-x overflow-y-auto!" },
    },
  ],
});

interface Props {
  /**
   * The box around the slides. Use the same `rounded-*` as on the slides, `overflow-visible` when
   * they have a shadow, and a height for vertical ones.
   */
  class?: ClassValue;
}

const props = defineProps<Props>();

const root = injectCarouselRootContext();
const gestures = inject(CAROUSEL_GESTURES)!;
useCarouselGlide(gestures);

const copies = inject(CAROUSEL_COPIES)!;
useLoopCopies(copies);

const fit = inject(CAROUSEL_FIT, null);
const { release } = useFittedOverlay(
  useTemplateRef<HTMLElement>("overlay"),
  useTemplateRef<HTMLElement>("view"),
  () => !!fit,
);

const styles = computed(() =>
  carouselContent({
    orientation: root.orientation.value,
    flowing: !!root.autoScroll.value,
    scrollOnly: gestures.scrollable.value && !gestures.draggable.value && !root.options.value.fade,
    grab: root.options.value.draggable && root.snapCount.value > 1,
  }),
);
</script>

<template>
  <div ref="view" data-slot="carousel-content" :class="styles.root({ class: props.class })">
    <CarouselViewport data-slot="carousel-viewport" :class="styles.viewport()">
      <CarouselContent data-slot="carousel-track" :class="styles.track()">
        <slot />
        <CarouselCopies v-if="copies">
          <slot />
        </CarouselCopies>
      </CarouselContent>
    </CarouselViewport>
    <!-- Stays in place over the slides. Lets the pointer through to them, except on the controls. -->
    <div
      v-if="$slots.overlay"
      ref="overlay"
      data-slot="carousel-overlay"
      :class="styles.overlay()"
      @pointerleave="release"
    >
      <slot name="overlay" />
    </div>
  </div>
</template>
