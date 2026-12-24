<script setup lang="ts">
import type { CarouselItemProps } from "reka-ui";
import { CarouselItem, injectCarouselRootContext, useForwardProps } from "reka-ui";
import { computed, ref, watch } from "vue";
import { unrefElement } from "@vueuse/core";
import { animate } from "motion-v";
import { tv, type ClassValue } from "tailwind-variants";

/** One slide giving way to another with `fade`. */
const FADE = { type: "spring", stiffness: 120, damping: 24 } as const;

const carouselItem = tv({
  // The gap is inside the slide, so basis-1/2 or basis-1/3 fit exactly
  base: [
    "min-h-0 min-w-0 shrink-0 grow-0 basis-full [scroll-snap-stop:var(--carousel-stop)]",
    "data-[orientation=horizontal]:ps-(--carousel-gap) data-[orientation=vertical]:pt-(--carousel-gap)",
  ],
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
    v-bind="forwarded"
    :class="carouselItem({ class: props.class })"
  >
    <slot v-bind="slotProps" />
  </CarouselItem>
</template>
