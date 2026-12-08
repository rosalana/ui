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

/** Finishing a step once the next one starts: quick, the step is already done. */
const FINISH = { type: "spring", stiffness: 420, damping: 40 } as const;

/** How long a single bar holds at its end before the next step starts over, in ms. */
const FINISH_HOLD = 300;

/** Space between the steps of the track, in px. */
const STEP_GAP_PX = 4;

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
  /**
   * The current step, like the action a server job is on. When it changes, the bar first finishes the
   * previous step, which is surely done, instead of jumping from wherever it was to the new value.
   * - Alone it's any key of the step: the bar runs to the end, then starts over for the new one.
   * - With `steps` it's the step's number from 1, and the bar moves on to the step's own piece of the track.
   */
  step?: number | string;
  /** Splits the track into this many steps. `model-value` is then the progress of the current `step`. */
  steps?: number;
  class?: ClassValue;
}

const props = withDefaults(defineProps<Props>(), {
  variant: "default",
  max: 100,
});

const delegated = computed(() => {
  const { class: _, variant, predict, active, step, steps, modelValue, max, ...rest } = props;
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

/** Number of steps the track is split into. */
const count = computed(() => Math.max(1, Math.round(props.steps ?? 1)));

/** Index of the current step, from 0. Only a numbered step of a split track has a place of its own. */
const stepIndex = computed(() => {
  if (count.value === 1 || typeof props.step !== "number") return 0;
  return Math.min(count.value - 1, Math.max(0, Math.round(props.step) - 1));
});

/** The real progress of the current step in percent, `null` while it's unknown. */
const real = computed(() => {
  const value = props.modelValue;
  if (value === null || value === undefined) return null;
  const max = props.max > 0 ? props.max : 100;
  return Math.min(100, Math.max(0, (value / max) * 100));
});

/** The real progress of the whole track, for screen readers. A split track reports it in percent. */
const ariaValue = computed(() => {
  if (count.value === 1) return props.modelValue;
  if (real.value === null) return null;
  return ((stepIndex.value + real.value / 100) / count.value) * 100;
});

const ariaMax = computed(() => (count.value === 1 ? props.max : 100));

const indeterminate = computed(() => real.value === null);

/** The step the bar shows as current. Lags behind `step` while the previous one finishes. */
const shownIndex = ref(stepIndex.value);

/** The previous step is running to its end, the new one waits. */
const finishing = ref(false);

// Fed nothing while a step finishes, so the prediction of the next one starts fresh
const predicted = usePredictedProgress(() =>
  props.predict && !finishing.value ? real.value : null,
);

/** Where the bar of the whole track is, in percent, from a progress of the current step. */
function overall(index: number, progress: number) {
  return ((index + progress / 100) / count.value) * 100;
}

/** Where the bar is drawn, in percent of the whole track. Follows the spring or the prediction. */
const fill = motionValue(overall(shownIndex.value, real.value ?? 0));
const shown = ref(fill.get());
const unsubscribe = fill.on("change", (latest) => (shown.value = latest));

const target = computed(() => {
  const progress = props.predict ? predicted.value : real.value;
  return progress === null ? null : overall(shownIndex.value, progress);
});

/**
 * A new step starts from its beginning and glides to whatever the server already reports. The
 * prediction would start right at that value, so the bar follows it with a spring until it catches up.
 */
const catchingUp = ref(false);

/** Closer than this (in percent) the spring has caught up with the prediction. */
const CAUGHT_UP = 0.3;

function follow(value: number) {
  if (!props.predict) {
    animate(fill, value, GLIDE);
  } else if (catchingUp.value) {
    animate(fill, value, GLIDE);
    if (Math.abs(fill.get() - value) < CAUGHT_UP) catchingUp.value = false;
  } else {
    fill.jump(value);
  }
}

watch(target, (value) => {
  if (value === null || finishing.value) return;
  follow(value);
});

let stepChange = 0;

/**
 * A new step means the previous one is done, so the bar runs to its end before it goes on. Only
 * forward: going back a step (a form's Back button) glides back right away.
 */
watch(
  () => props.step,
  async (next, previous) => {
    if (next === previous) return;
    const change = ++stepChange;
    const index = stepIndex.value;
    const single = count.value === 1;

    if (!single && index <= shownIndex.value) {
      finishing.value = false;
      shownIndex.value = index;
      if (target.value !== null) animate(fill, target.value, GLIDE);
      return;
    }

    finishing.value = true;
    await animate(fill, single ? 100 : overall(index, 0), FINISH);
    if (single) await new Promise((resolve) => setTimeout(resolve, FINISH_HOLD));
    if (change !== stepChange) return;

    if (single) fill.jump(0);
    shownIndex.value = index;
    catchingUp.value = true;
    finishing.value = false;
    if (target.value !== null) follow(target.value);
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

/** The pieces of a split track, each with how much of it is filled, from 0 to 1. */
const segments = computed(() => {
  const n = count.value;
  const half = n > 1 ? STEP_GAP_PX / 2 : 0;
  return Array.from({ length: n }, (_, index) => ({
    index,
    filled: Math.min(1, Math.max(0, (level.value / 100) * n - index)),
    style: {
      insetInlineStart: `calc(${(index / n) * 100}% + ${index > 0 ? half : 0}px)`,
      insetInlineEnd: `calc(${((n - 1 - index) / n) * 100}% + ${index < n - 1 ? half : 0}px)`,
    },
  }));
});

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

/** The sheen only runs over the current step while it's on its way. */
const sheen = computed(
  () =>
    props.active &&
    !indeterminate.value &&
    (segments.value[shownIndex.value]?.filled ?? 1) < 1,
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
    :model-value="ariaValue"
    :max="ariaMax"
    :get-value-text="valueText"
    :class="progressRoot({ class: props.class })"
  >
    <span
      v-for="segment in segments"
      :key="segment.index"
      data-slot="progress-step"
      class="absolute inset-y-0"
      :style="segment.style"
    >
      <span data-slot="progress-track" :class="progressTrack({ variant })" />
      <ProgressIndicator
        v-if="indeterminate && segment.index === shownIndex"
        data-slot="progress-indicator"
        :class="progressIndicator({ variant })"
        :style="sweepStyle"
      />
      <ProgressIndicator v-else as-child>
        <!-- Gives a little pulse once it fills up -->
        <motion.span
          data-slot="progress-indicator"
          :class="progressIndicator({ variant })"
          :style="piece(0, segment.filled * 100)"
          :initial="false"
          :animate="segment.filled >= 1 ? { scaleY: [1, 1.5, 1] } : { scaleY: 1 }"
          :transition="{ duration: 0.45, ease: 'easeOut' }"
        >
          <span
            v-if="sheen && segment.index === shownIndex"
            data-slot="progress-sheen"
            aria-hidden="true"
            :class="progressSheen()"
            :style="glintStyle"
          />
        </motion.span>
      </ProgressIndicator>
    </span>
  </ProgressRoot>
</template>
