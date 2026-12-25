<script setup lang="ts">
import type { CarouselItemProps } from "reka-ui";
import { CarouselItem, injectCarouselRootContext, useForwardProps } from "reka-ui";
import { computed, inject, ref, watch } from "vue";
import { unrefElement } from "@vueuse/core";
import { animate } from "motion-v";
import { tv, type ClassValue } from "tailwind-variants";
import { useLocale } from "../../../composables/useLocale";
import { CAROUSEL_COPIES, CAROUSEL_COPY, CAROUSEL_FIT } from "./context";
import { COPY, SHORT_LOOP } from "./copies";
import { pictureOf } from "./fit";

/** One slide giving way to another with `fade`. */
const FADE = { type: "spring", stiffness: 120, damping: 24 } as const;

const carouselItem = tv({
  // The gap is inside the slide, so basis-1/2 or basis-1/3 fit exactly
  base: [
    "min-h-0 min-w-0 shrink-0 grow-0 basis-full [scroll-snap-stop:var(--carousel-stop)]",
    "data-[orientation=horizontal]:ps-(--carousel-gap) data-[orientation=vertical]:pt-(--carousel-gap)",
  ],
  variants: {
    // The picture is as large as the dialog lets it be, whole and in its own shape
    fit: {
      true: [
        "grid grid-cols-1 items-center [&>[data-slot=image],&>img]:justify-self-center",
        "[&>[data-slot=image],&>img]:aspect-(--slide-ratio) [&>[data-slot=image],&>img]:h-auto",
        "[&>[data-slot=image],&>img]:w-[min(100%,calc(var(--carousel-height)*var(--slide-ratio)))]",
      ],
    },
  },
});

interface Props extends CarouselItemProps {
  /** `basis-*` sets the size of the slide, the whole view by default. */
  class?: ClassValue;
}

const props = defineProps<Props>();
const delegated = computed(() => {
  const { class: _, ...rest } = props;
  return rest;
});
const forwarded = useForwardProps(delegated);

const root = injectCarouselRootContext();
const item = ref();

const fit = inject(CAROUSEL_FIT, null);

/** Shape of a picture that hasn't loaded, or has none to show. */
const DEFAULT_RATIO = 16 / 9;
const ownRatio = ref<number>();

/** The events of an image don't bubble, so they are caught on the way down to it. */
function onPicture(event: Event) {
  const image = event.target;
  const picture = pictureOf(unrefElement(item) as HTMLElement | undefined);
  if (!fit || !(image instanceof HTMLImageElement) || !picture?.contains(image)) return;
  const known = event.type === "load" && image.naturalWidth && image.naturalHeight;
  ownRatio.value = known ? image.naturalWidth / image.naturalHeight : undefined;
}

const style = computed(() =>
  fit
    ? { "--slide-ratio": String(fit.value.ratio ?? ownRatio.value ?? DEFAULT_RATIO) }
    : undefined,
);

const { t } = useLocale();
const copies = inject(CAROUSEL_COPIES)!;
const copy = inject(CAROUSEL_COPY, false);

/** With the slides rendered twice reka-ui would name them "3 of 4". */
const label = computed(() => {
  const el = unrefElement(item) as HTMLElement | undefined;
  const index = el && root.itemIndex.value.get(el);
  if (!copies.value || index === undefined || root.tabGroups.value.length) return {};
  return {
    "aria-label": t("carousel.slide", { index: (index % SHORT_LOOP) + 1, total: SHORT_LOOP }),
  };
});

const active = computed(() => {
  const el = unrefElement(item) as HTMLElement | undefined;
  const index = el && root.itemIndex.value.get(el);
  return index === undefined ? undefined : root.activeItems.value.has(index);
});

// reka-ui switches the opacity at once, the spring plays over it from where the slide is now
watch(active, (value, previous) => {
  const el = unrefElement(item) as HTMLElement | undefined;
  if (!el || value === undefined || previous === undefined) return;
  if (!root.options.value.fade || root.reducedMotion.value) return;
  animate(el, { opacity: [Number(getComputedStyle(el).opacity), value ? 1 : 0] }, FADE);
});
</script>

<template>
  <CarouselItem
    ref="item"
    v-slot="slotProps"
    data-slot="carousel-item"
    v-bind="{ ...forwarded, ...label, ...(copy ? { [COPY]: '' } : {}) }"
    :class="carouselItem({ fit: !!fit, class: props.class })"
    :style="style"
    @load.capture="onPicture"
    @error.capture="onPicture"
  >
    <slot v-bind="slotProps" />
  </CarouselItem>
</template>
