<script setup lang="ts">
import type { CarouselRootEmits, CarouselRootProps } from "reka-ui";
import {
  CarouselRoot,
  ConfigProvider,
  injectConfigProviderContext,
  useForwardPropsEmits,
} from "reka-ui";
import { computed, provide } from "vue";
import { tv, type ClassValue } from "tailwind-variants";
import { useLocale } from "../../../composables/useLocale";
import { CAROUSEL_GESTURES } from "./context";

defineOptions({ inheritAttrs: false });

const carousel = tv({
  base: [
    "relative flex w-full min-w-0 flex-col gap-4",
    // Vertical slides have the indicators next to them
    "data-[orientation=vertical]:flex-row data-[orientation=vertical]:items-center",
  ],
});

interface Props extends CarouselRootProps {
  /**
   * The slides stay in place and fade into each other. Turns off both dragging and scrolling, set
   * `draggable` or `scrollable` to have them back.
   */
  fade?: boolean;
  /** Dragging with a mouse and swiping with a finger. On by default, off with `fade`. */
  draggable?: boolean;
  /** Scrolling with a trackpad or a horizontal wheel. On by default, off with `fade`. */
  scrollable?: boolean;
  /**
   * Lets one swipe of a finger pass several slides. Dragging with a mouse always ends where it
   * was let go.
   */
  skipSnaps?: boolean;
  /** Space between the slides, in px. */
  gap?: number;
  class?: ClassValue;
}

const props = withDefaults(defineProps<Props>(), {
  gap: 16,
  // Absent booleans would be false, reka-ui has to see them as not set
  draggable: undefined,
  scrollable: undefined,
  playing: undefined,
  defaultPlaying: undefined,
  containScroll: undefined,
});
const emit = defineEmits<CarouselRootEmits>();

const delegated = computed(() => {
  const { class: _, gap, skipSnaps, draggable, scrollable, ...rest } = props;
  return rest;
});
const forwarded = useForwardPropsEmits(delegated, emit);

// Faded slides don't move, so there is nothing to grab or scroll unless the app says so
const draggable = computed(() => props.draggable ?? !props.fade);
const scrollable = computed(() => props.scrollable ?? !props.fade);
provide(CAROUSEL_GESTURES, { draggable, scrollable });

const { t } = useLocale();

// The parts take their labels from the nearest ConfigProvider. The app's own one, if there is
// any, keeps its other settings.
const provider = injectConfigProviderContext(null);

// reka-ui fills in the {index} and {total}
const translations = computed(() => ({
  carouselRoleDescription: t("carousel.role"),
  carouselSlideRoleDescription: t("carousel.slideRole"),
  carouselSlideLabel: t("carousel.slide"),
  carouselPrev: t("carousel.previous"),
  carouselNext: t("carousel.next"),
  carouselIndicatorGroup: t("carousel.indicators"),
  carouselIndicator: t("carousel.indicator"),
  carouselIndicatorTab: t("carousel.indicator"),
  carouselStartRotation: t("carousel.play"),
  carouselStopRotation: t("carousel.pause"),
}));
</script>

<template>
  <ConfigProvider
    :dir="provider?.dir?.value"
    :locale="provider?.locale?.value"
    :scroll-body="provider?.scrollBody?.value"
    :nonce="provider?.nonce?.value"
    :teleport-to="provider?.teleportTo?.value"
    :use-id="provider?.useId"
    :translations="translations"
  >
    <!-- skip-snaps is always on, or reka-ui would return a long drag to the slide next to the
         first one. A swipe is native and stops at every slide by CSS, see CarouselItem. -->
    <CarouselRoot
      v-slot="slotProps"
      data-slot="carousel"
      v-bind="{ ...$attrs, ...forwarded }"
      skip-snaps
      :draggable="draggable"
      :class="carousel({ class: props.class })"
      :style="{
        '--carousel-gap': `${gap}px`,
        '--carousel-stop': skipSnaps ? 'normal' : 'always',
      }"
    >
      <slot v-bind="slotProps" />
    </CarouselRoot>
  </ConfigProvider>
</template>
