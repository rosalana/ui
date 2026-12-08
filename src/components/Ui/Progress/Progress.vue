<script setup lang="ts">
import type { ProgressRootProps } from "reka-ui";
import { ProgressIndicator, ProgressRoot, useForwardProps } from "reka-ui";
import { tv, type VariantProps, type ClassValue } from "tailwind-variants";
import { computed, onBeforeUnmount, onMounted, ref, watch } from "vue";
import { animate, motion, motionValue } from "motion-v";
import { useLocale } from "../../../composables/useLocale";
import { usePredictedProgress } from "../../../composables/usePredictedProgress";

/** A new value set from outside: glide over with a soft landing. */
const GLIDE = { type: "spring", stiffness: 260, damping: 32 } as const;

/** One sweep of the indeterminate bar across the track, in seconds. */
const SWEEP_DURATION = 1.6;

/** One run of the sheen over the bar, in seconds, and the pause before the next one. */
const SHEEN_DURATION = 1.5;
const SHEEN_PAUSE = 0.5;

/** Width of the sheen, the same on a short bar and a long one. */
const SHEEN_WIDTH = "4rem";

const progressRoot = tv({
  base: "relative h-2 w-full",
});

const progressTrack = tv({
  base: "absolute inset-0 rounded-full",
  variants: {
    variant: {
      default: "bg-primary/20",
      success: "bg-success/20",
      warning: "bg-warning/20",
      destructive: "bg-destructive/20",
      info: "bg-info/20",
    },
  },
});

const progressIndicator = tv({
  base: [
    "absolute inset-y-0 overflow-hidden rounded-full",
    "shadow-[0_1px_4px_-1px,0_2px_10px_-3px]",
    "transition-[background-color,box-shadow] duration-300",
  ],
  variants: {
    variant: {
      default: "bg-primary shadow-primary/60",
      success: "bg-success shadow-success/60",
      warning: "bg-warning shadow-warning/60",
      destructive: "bg-destructive shadow-destructive/60",
      info: "bg-info shadow-info/60",
    },
  },
  defaultVariants: {
    variant: "default",
  },
});

const progressSheen = tv({
  base: [
    "pointer-events-none absolute inset-y-0 w-16",
    "bg-linear-to-r from-transparent via-white/45 to-transparent",
    "motion-reduce:hidden",
  ],
});

type ProgressVariants = VariantProps<typeof progressIndicator>;

interface Props extends ProgressRootProps {
  variant?: ProgressVariants["variant"];
  /**
   * Smooths a progress that arrives in coarse or irregular steps, like a job polled every few seconds.
   * The bar keeps moving at the measured rate between the updates, slows down as it runs ahead and
   * never reaches the end before the task does. See `usePredictedProgress`.
   */
  predict?: boolean;
  /** The task is running: a soft sheen runs backwards over the bar, which makes the wait feel shorter. */
  active?: boolean;
  class?: ClassValue;
}

const props = withDefaults(defineProps<Props>(), {
  variant: "default",
  max: 100,
});

const delegated = computed(() => {
  const { class: _, variant, predict, active, ...rest } = props;
  return rest;
});

const forwarded = useForwardProps(delegated);

const { locale } = useLocale();

const percentFormat = computed(
  () =>
    new Intl.NumberFormat(locale.value, {
      style: "percent",
      maximumFractionDigits: 0,
    }),
);

/** Read out as a percentage in the app locale, unless the app passes its own text. */
function valueText(value: number | null | undefined, max: number) {
  if (props.getValueText) return props.getValueText(value, max);
  if (value === null || value === undefined) return undefined;
  return percentFormat.value.format(value / max);
}

/** The real progress in percent, `null` while it's unknown. */
const real = computed(() => {
  const value = props.modelValue;
  if (value === null || value === undefined) return null;
  const max = props.max > 0 ? props.max : 100;
  return Math.min(100, Math.max(0, (value / max) * 100));
});

const indeterminate = computed(() => real.value === null);

const predicted = usePredictedProgress(() =>
  props.predict ? real.value : null,
);

/** Where the bar is drawn, in percent. Follows the spring or the prediction. */
const fill = motionValue(real.value ?? 0);
const shown = ref(fill.get());
const unsubscribe = fill.on("change", (latest) => (shown.value = latest));

watch(
  () => (props.predict ? predicted.value : real.value),
  (target) => {
    if (target === null) return;
    if (props.predict) fill.jump(target);
    else animate(fill, target, GLIDE);
  },
);

/** A looping motion value from 0 to `to`, running only while asked. */
function useLoop(to: number, options: { duration: number; repeatDelay?: number }) {
  const value = motionValue(0);
  const current = ref(0);
  const unsubscribeLoop = value.on("change", (latest) => (current.value = latest));
  let running: ReturnType<typeof animate> | undefined;

  function toggle(on: boolean) {
    running?.stop();
    running = undefined;
    value.jump(0);
    if (on) running = animate(value, [0, to], { ...options, ease: "linear", repeat: Infinity });
  }

  function stop() {
    running?.stop();
    unsubscribeLoop();
  }

  return { current, toggle, stop };
}

/** Phase of the indeterminate bar: 0 before the start of the track, 1 past its end. */
const sweep = useLoop(1, { duration: SWEEP_DURATION });

/** Phase of the sheen: 0 at the head of the bar, 1 past its start. */
const glint = useLoop(1, { duration: SHEEN_DURATION, repeatDelay: SHEEN_PAUSE });

onBeforeUnmount(() => {
  sweep.stop();
  glint.stop();
  unsubscribe();
});

/** The bar from one percentage of the track to another. */
function piece(from: number, to: number) {
  from = Math.min(100, Math.max(0, from));
  to = Math.min(100, Math.max(0, to));
  if (to <= from) return { display: "none" };
  return { insetInlineStart: `${from}%`, insetInlineEnd: `${100 - to}%` };
}

const level = computed(() => Math.min(100, Math.max(0, shown.value)));

/**
 * The indeterminate bar sweeps across the track, easing in and out. It's short as it enters and
 * leaves and stretches out in the middle, where it moves the fastest.
 */
const sweepStyle = computed(() => {
  const phase = sweep.current.value;
  const eased = (1 - Math.cos(Math.PI * phase)) / 2;
  const width = 18 + 22 * Math.sin(Math.PI * phase);
  const from = eased * (100 + width) - width;
  return piece(from, from + width);
});

/** The sheen runs from the head of the bar back to its start, at the same width on any bar. */
const glintStyle = computed(() => {
  const phase = glint.current.value;
  return { left: `calc(${(1 - phase) * 100}% - ${phase} * ${SHEEN_WIDTH})` };
});

/** Finished: the bar gives a little pulse once it fills the track. */
const done = computed(() => !indeterminate.value && level.value >= 100);

/** The sheen only runs over a bar that is still on its way. */
const sheen = computed(
  () => props.active && !indeterminate.value && level.value < 100,
);

// Loops start only in the browser, the server renders them at rest
onMounted(() => {
  watch(indeterminate, sweep.toggle, { immediate: true });
  watch(sheen, glint.toggle, { immediate: true });
});
</script>

<template>
  <ProgressRoot
    data-slot="progress"
    v-bind="forwarded"
    :get-value-text="valueText"
    :class="progressRoot({ class: props.class })"
  >
    <span data-slot="progress-track" :class="progressTrack({ variant })" />
    <ProgressIndicator
      v-if="indeterminate"
      data-slot="progress-indicator"
      :class="progressIndicator({ variant })"
      :style="sweepStyle"
    />
    <template v-else>
      <ProgressIndicator as-child>
        <motion.span
          data-slot="progress-indicator"
          :class="progressIndicator({ variant })"
          :style="piece(0, level)"
          :initial="false"
          :animate="done ? { scaleY: [1, 1.5, 1] } : { scaleY: 1 }"
          :transition="{ duration: 0.45, ease: 'easeOut' }"
        >
          <span
            v-if="sheen"
            data-slot="progress-sheen"
            aria-hidden="true"
            :class="progressSheen()"
            :style="glintStyle"
          />
        </motion.span>
      </ProgressIndicator>
    </template>
  </ProgressRoot>
</template>
