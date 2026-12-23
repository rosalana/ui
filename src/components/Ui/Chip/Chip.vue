<script setup lang="ts">
import type { PrimitiveProps } from "reka-ui";
import { computed, ref, toRef } from "vue";
import { Primitive } from "reka-ui";
import { AnimatePresence, motion } from "motion-v";
import { tv, type VariantProps, type ClassValue } from "tailwind-variants";
import tailwindColors from "tailwindcss/colors";
import type { TailwindColorName } from "../../../plugin";
import { useColorBehind } from "../../../composables/useColorBehind";

const chip = tv({
  slots: {
    root: "relative inline-flex shrink-0",
    // Positions the indicator, kept apart from `indicator` so motion's scale doesn't fight the translate
    anchor: "pointer-events-none absolute z-10 flex",
    indicator: [
      "flex items-center justify-center rounded-full font-semibold leading-none whitespace-nowrap tabular-nums",
      "bg-(--chip-bg) text-white dark:bg-(--chip-bg-dark)",
      // Cuts the chip out of the element, in the color of the surface around it
      "ring-3 ring-(--chip-ring,var(--color-background))",
    ],
    ping: "absolute inset-0 rounded-full bg-(--chip-bg) opacity-60 animate-ping dark:bg-(--chip-bg-dark)",
  },
  variants: {
    size: {
      sm: { indicator: "min-w-2.5 h-2.5 text-[10px]" },
      default: { indicator: "min-w-3.5 h-3.5 text-[11px]" },
      lg: { indicator: "min-w-4.5 h-4.5 text-xs" },
    },
    // A chip with text grows into a small pill
    hasText: {
      true: {},
    },
    // The chip is centered on a point, given by `inset` below
    position: {
      "top-right": { anchor: "translate-x-1/2 -translate-y-1/2" },
      "bottom-right": { anchor: "translate-x-1/2 translate-y-1/2" },
      "top-left": { anchor: "-translate-x-1/2 -translate-y-1/2" },
      "bottom-left": { anchor: "-translate-x-1/2 translate-y-1/2" },
    },
    inset: {
      true: {},
      false: {},
    },
  },
  compoundVariants: [
    { hasText: true, size: "sm", class: { indicator: "min-w-4 h-4 px-1" } },
    { hasText: true, size: "default", class: { indicator: "min-w-5 h-5 px-1.5" } },
    { hasText: true, size: "lg", class: { indicator: "min-w-6 h-6 px-1.5" } },
    // The corner of a box, a little inside for its rounding
    { inset: false, position: "top-right", class: { anchor: "top-0.5 right-0.5" } },
    { inset: false, position: "bottom-right", class: { anchor: "bottom-0.5 right-0.5" } },
    { inset: false, position: "top-left", class: { anchor: "top-0.5 left-0.5" } },
    { inset: false, position: "bottom-left", class: { anchor: "bottom-0.5 left-0.5" } },
    // The edge of a circle at 45°, (1 - 1 / √2) / 2 of its size from the corner of the box
    { inset: true, position: "top-right", class: { anchor: "top-[14.65%] right-[14.65%]" } },
    { inset: true, position: "bottom-right", class: { anchor: "bottom-[14.65%] right-[14.65%]" } },
    { inset: true, position: "top-left", class: { anchor: "top-[14.65%] left-[14.65%]" } },
    { inset: true, position: "bottom-left", class: { anchor: "bottom-[14.65%] left-[14.65%]" } },
  ],
  defaultVariants: {
    size: "default",
    position: "top-right",
    inset: false,
  },
});

type ChipVariants = VariantProps<typeof chip>;

interface Props extends PrimitiveProps {
  /** Any Tailwind palette color, like UiTag's. */
  color?: TailwindColorName;
  size?: ChipVariants["size"];
  position?: ChipVariants["position"];
  /** Text inside the chip, e.g. an unread count. Without it (or a `content` slot) the chip is a plain dot. */
  text?: string | number;
  /** Caps a numeric `text`, e.g. `max: 99` shows "99+". */
  max?: number;
  /** Shows or hides the chip with a spring animation. */
  show?: boolean;
  /** Places the chip on the edge of a round element, such as an avatar. Without it the chip sits on the corner of a box, such as a button. */
  inset?: boolean;
  /** Adds a soft pulsing ring to draw attention. */
  pulse?: boolean;
  /** Classes for the chip itself, not the wrapper. */
  class?: ClassValue;
}

const props = withDefaults(defineProps<Props>(), {
  as: "div",
  color: "blue",
  size: "default",
  position: "top-right",
  show: true,
  inset: false,
  pulse: false,
});

const slots = defineSlots<{
  /** The element the chip is pinned to, e.g. a button or an avatar. */
  default?: () => any;
  /** Overrides the chip content, which defaults to `text` (capped by `max`). */
  content?: () => any;
}>();

const label = computed(() => {
  if (props.text === undefined || props.text === null || props.text === "") return null;
  if (typeof props.text === "number" && props.max !== undefined && props.text > props.max) {
    return `${props.max}+`;
  }
  return String(props.text);
});

const anchor = ref<HTMLElement | null>(null);
// Read again each time the chip shows, the surface may have changed since
const { color: behind } = useColorBehind(anchor, toRef(props, "show"));

const colorStyle = computed(() => {
  const color = tailwindColors[props.color];
  return { "--chip-bg": color[500], "--chip-bg-dark": color[600], "--chip-ring": behind.value };
});

const styles = computed(() =>
  chip({
    size: props.size,
    position: props.position,
    inset: props.inset,
    hasText: !!label.value || !!slots.content,
  }),
);
</script>

<template>
  <Primitive
    data-slot="chip"
    :as="as"
    :as-child="asChild"
    :class="styles.root()"
  >
    <slot />
    <span ref="anchor" :class="styles.anchor()">
      <AnimatePresence>
        <motion.span
          v-if="show"
          data-slot="chip-indicator"
          :initial="{ scale: 0, opacity: 0 }"
          :animate="{ scale: 1, opacity: 1 }"
          :exit="{ scale: 0, opacity: 0 }"
          :transition="{ type: 'spring', stiffness: 500, damping: 25 }"
          :style="colorStyle"
          :class="styles.indicator({ class: [pulse && 'relative', props.class] })"
        >
          <span v-if="pulse" :class="styles.ping()" />
          <span v-if="slots.content || label" class="relative inline-flex items-center">
            <slot name="content">{{ label }}</slot>
          </span>
        </motion.span>
      </AnimatePresence>
    </span>
  </Primitive>
</template>
