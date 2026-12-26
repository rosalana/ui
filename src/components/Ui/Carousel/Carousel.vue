<script setup lang="ts">
import type { CarouselRootEmits, CarouselRootProps } from "reka-ui";
import {
  CarouselRoot,
  ConfigProvider,
  injectConfigProviderContext,
  useForwardPropsEmits,
} from "reka-ui";
import { computed, nextTick, provide, ref, watch } from "vue";
import { tv, type ClassValue } from "tailwind-variants";
import { useLocale } from "../../../composables/useLocale";
import { CAROUSEL_COPIES, CAROUSEL_GESTURES } from "./context";
import { SHORT_LOOP } from "./copies";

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
   * Nothing in the carousel reacts to the mouse, a finger or the keyboard, the mouse over it doesn't
   * pause it either. It looks the same and goes on moving on its own or by the app. Screen readers
   * skip it.
   */
  disabled?: boolean;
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
  const { class: _, gap, skipSnaps, draggable, scrollable, disabled, modelValue, defaultValue, ...rest } =
    props;
  return rest;
});
const forwarded = useForwardPropsEmits(delegated, emit);

const uncontrolled = ref(props.defaultValue ?? 0);
/** The slide the app knows about. */
const index = computed(() => props.modelValue ?? uncontrolled.value);

// Two slides of a loop are rendered twice, see `useLoopCopies`. Only the parts know about it.
const copies = ref(false);
provide(CAROUSEL_COPIES, copies);
/** The one of the four slides that is current then. */
const copyIndex = ref(0);

function followIndex() {
  if (copyIndex.value % SHORT_LOOP === index.value) return;
  copyIndex.value = (copyIndex.value + 1) % (2 * SHORT_LOOP);
}
watch(index, followIndex, { flush: "sync" });
watch(copies, () => (copyIndex.value = index.value), { flush: "sync" });

const original = (value: number) => (copies.value ? value % SHORT_LOOP : value);

const model = computed(() => ({
  modelValue: copies.value ? copyIndex.value : index.value,
  "onUpdate:modelValue": (value: number) => {
    copyIndex.value = value;
    const next = original(value);
    if (next === index.value) return;
    uncontrolled.value = next;
    emit("update:modelValue", next);
    // An app that keeps its own value keeps the slide too
    if (copies.value) nextTick(followIndex);
  },
  onSettle: (value: number) => emit("settle", original(value)),
}));

/** What the slot gets, counted without the copies. */
const forApp = <T extends { snapCount: number; scrollTo: (index: number) => boolean }>(slotProps: T) => ({
  ...slotProps,
  modelValue: index.value,
  snapCount: copies.value ? SHORT_LOOP : slotProps.snapCount,
  scrollTo: (to: number) => {
    if (!copies.value) return slotProps.scrollTo(to);
    if (to === index.value || to < 0 || to >= SHORT_LOOP) return false;
    return slotProps.scrollTo((copyIndex.value + 1) % (2 * SHORT_LOOP));
  },
});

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
      v-bind="{ ...$attrs, ...forwarded, ...model }"
      skip-snaps
      :draggable="draggable"
      :inert="disabled || $attrs.inert || undefined"
      :class="carousel({ class: props.class })"
      :style="{
        '--carousel-gap': `${gap}px`,
        '--carousel-stop': skipSnaps ? 'normal' : 'always',
      }"
    >
      <slot v-bind="forApp(slotProps)" />
    </CarouselRoot>
  </ConfigProvider>
</template>
