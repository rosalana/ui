<script setup lang="ts">
import { CarouselIndicator, CarouselIndicatorGroup, injectCarouselRootContext } from "reka-ui";
import { computed, inject, useTemplateRef } from "vue";
import { motion } from "motion-v";
import { tv, type ClassValue } from "tailwind-variants";
import { useLocale } from "../../../composables/useLocale";
import { CAROUSEL_COPIES } from "./context";
import { SHORT_LOOP } from "./copies";
import { useIndicatorStrip } from "./strip";

const SPRING = { type: "spring", stiffness: 400, damping: 30 } as const;

/** Length of a dot, and of the one of the current slide. With the unit, or the server render has none. */
const DOT = "8px";
const DOT_ACTIVE = "24px";

/** A dot with the button around it, in px. The current one is as long as two. */
const DOT_STEP = 16;

const carouselIndicators = tv({
  slots: {
    root: [
      "flex min-h-6 min-w-0 justify-center",
      "in-data-[slot=carousel-overlay]:pointer-events-auto in-data-[slot=carousel-overlay]:absolute",
      "in-data-[slot=carousel-overlay]:rounded-full in-data-[slot=carousel-overlay]:bg-background",
      "in-data-[slot=carousel-overlay]:shadow-[0_2px_8px_-3px,0_4px_20px_-4px] in-data-[slot=carousel-overlay]:shadow-muted/40",
    ],
    // Scrolls when the indicators don't fit, only along the carousel. Its ends fade where there are more of them
    strip: [
      "relative flex items-center justify-center-safe",
      "[scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
    ],
    indicator: [
      "group shrink-0 cursor-pointer rounded-lg aria-selected:cursor-default",
      "outline-none focus-visible:ring-2 focus-visible:ring-ring/30",
    ],
    dot: [
      "relative block overflow-hidden rounded-full bg-foreground/20 transition-colors duration-200",
      "group-hover:bg-foreground/35",
    ],
    fill: "absolute start-0 top-0 rounded-full bg-primary",
  },
  variants: {
    orientation: {
      horizontal: {
        root: "in-data-[slot=carousel-overlay]:bottom-3 in-data-[slot=carousel-overlay]:left-1/2 in-data-[slot=carousel-overlay]:-translate-x-1/2 in-data-[slot=carousel-overlay]:max-w-[calc(100%-1.5rem)] in-data-[slot=carousel-overlay]:px-1.5",
        strip:
          "min-w-0 overflow-x-auto overflow-y-hidden overscroll-x-contain [mask-image:linear-gradient(to_right,transparent,#000_var(--fade-from,0px),#000_calc(100%-var(--fade-to,0px)),transparent)]",
        fill: "h-full",
      },
      vertical: {
        root: "flex-col self-stretch in-data-[slot=carousel-overlay]:end-3 in-data-[slot=carousel-overlay]:top-1/2 in-data-[slot=carousel-overlay]:-translate-y-1/2 in-data-[slot=carousel-overlay]:max-h-[calc(100%-1.5rem)] in-data-[slot=carousel-overlay]:py-1.5",
        // As high as the slides next to it, a long strip must not stretch the carousel
        strip:
          "min-h-0 flex-1 basis-0 flex-col overflow-x-hidden overflow-y-auto overscroll-y-contain in-data-[slot=carousel-overlay]:basis-auto [mask-image:linear-gradient(to_bottom,transparent,#000_var(--fade-from,0px),#000_calc(100%-var(--fade-to,0px)),transparent)]",
        fill: "w-full",
      },
    },
    /** The app's own indicators, like thumbnails. The padding is room for their rings. */
    custom: { true: { strip: "gap-2 p-1" }, false: "" },
    // Nothing to choose from, or not known yet: the place stays taken so nothing jumps
    empty: { true: { root: "invisible" } },
  },
  compoundVariants: [
    // The dot is small, the button around it is not
    { custom: false, orientation: "horizontal", class: { strip: "max-w-34", indicator: "px-1 py-2" } },
    { custom: false, orientation: "vertical", class: { strip: "max-h-34 my-auto", indicator: "px-2 py-1" } },
  ],
});

interface Props {
  class?: ClassValue;
}

const props = defineProps<Props>();

const slots = defineSlots<{
  /** Your own indicator, for example a UiImage as a thumbnail. `item` is the first slide of the step, the same as `index` when a step is one slide. */
  default?: (props: { index: number; item: number; active: boolean }) => unknown;
}>();

const root = injectCarouselRootContext();
const vertical = computed(() => root.orientation.value === "vertical");

const custom = computed(() => !!slots.default);

const styles = computed(() =>
  carouselIndicators({
    orientation: root.orientation.value,
    custom: custom.value,
    empty: root.snapCount.value < 2,
  }),
);

const strip = useTemplateRef<HTMLElement>("strip");
// The dots are just changing their length, so the place of the current one is counted
const { updateFade, stop } = useIndicatorStrip(strip, (index) =>
  custom.value ? undefined : (index + 1) * DOT_STEP,
);

// Two slides rendered twice still have two indicators, each for the nearer one of its slides
const { t } = useLocale();
const copies = inject(CAROUSEL_COPIES)!;
const count = computed(() => (copies.value ? SHORT_LOOP : root.snapCount.value));

function snapOf(index: number) {
  const current = root.modelValue.value;
  if (!copies.value) return index;
  return current % SHORT_LOOP === index ? current : (current + 1) % root.snapCount.value;
}

const labelOf = (index: number) =>
  copies.value ? { "aria-label": t("carousel.indicator", { index: index + 1 }) } : {};

const itemOf = (index: number) => (copies.value ? index : (root.snaps.value[index]?.items[0] ?? index));

/** With autoplay the current dot fills up until the next slide comes. */
const delay = computed(() => (root.playing.value ? root.autoplay.value?.delay : undefined));
const running = computed(() => !root.paused.value && !root.dragging.value);

const dot = (active: boolean) => {
  const length = active ? DOT_ACTIVE : DOT;
  return vertical.value ? { width: DOT, height: length } : { width: length, height: DOT };
};
const along = (value: string) => (vertical.value ? { height: value } : { width: value });
</script>

<template>
  <CarouselIndicatorGroup data-slot="carousel-indicators" :class="styles.root({ class: props.class })">
    <div
      ref="strip"
      data-slot="carousel-indicators-strip"
      :class="styles.strip()"
      @scroll.passive="updateFade"
      @wheel.passive="stop"
      @pointerdown="stop"
    >
      <CarouselIndicator
        v-for="number in count"
        :key="number"
        v-slot="{ active }"
        :index="snapOf(number - 1)"
        v-bind="labelOf(number - 1)"
        data-slot="carousel-indicator"
        :class="styles.indicator()"
      >
        <slot :index="number - 1" :item="itemOf(number - 1)" :active="active">
          <motion.span
            :initial="dot(active)"
            :animate="dot(active)"
            :transition="SPRING"
            :class="styles.dot()"
          >
            <!-- The timer starts over after a pause, so does the fill -->
            <motion.span
              v-if="active && delay"
              :key="`timer-${delay}`"
              :initial="along('0%')"
              :animate="along(running ? '100%' : '0%')"
              :transition="running ? { duration: delay / 1000, ease: 'linear' } : SPRING"
              :class="styles.fill()"
            />
            <motion.span
              v-else
              key="current"
              :initial="false"
              :animate="{ opacity: active ? 1 : 0 }"
              :transition="SPRING"
              :class="styles.fill({ class: 'size-full' })"
            />
          </motion.span>
        </slot>
      </CarouselIndicator>
    </div>
  </CarouselIndicatorGroup>
</template>
