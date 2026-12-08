import { tryOnMounted, useRafFn } from "@vueuse/core";
import { readonly, shallowRef, toValue, watch } from "vue";
import type { MaybeRefOrGetter, Ref } from "vue";

type ProgressSample = {
  value: number;
  at: number;
};

type ProgressPrediction = {
  history: ProgressSample[];
  from: number;
  at: number;
  startVelocity: number;
  velocity: number;
  lookahead: number;
  blend: number;
  limit: number;
};

/** Real samples kept to measure the rate of the task. */
const HISTORY = 10;
/** How far ahead to extrapolate, as a multiple of the usual time between two samples. */
const LOOKAHEAD = 1.5;
/** Shortest extrapolation, in ms. */
const MIN_LOOKAHEAD = 1000;
/** Time to run from wherever the bar is to the end once the task is done, in ms. Short on purpose, a quick end feels fast. */
const FINISH = 400;
/** Longest time to ease from the previous speed into the new one, in ms. */
const MAX_BLEND = 500;
/** Share of the remaining way the bar may run ahead of the real progress. */
const LEAD = 0.25;
/** The bar never moves slower than this share of the real rate, so it doesn't stall between samples. */
const MIN_SPEED = 0.5;
/** A fresh task moves at least this far right away, so a start is noticed before the first real update. */
const HEAD_START = 8;
/** The prediction never reaches the end by itself, only the real progress does. */
const CEILING = 99;
/** Below this distance from its limit the bar counts as settled and stops animating. */
const SETTLED = 0.01;

/**
 * Smooths a real progress (0–100) that arrives in coarse or irregular steps into a value that moves
 * all the time, for a progress bar that never freezes and never jumps.
 *
 * Between two real updates it keeps going at the measured rate and slows down as it runs ahead,
 * so it never gets far ahead of the real progress and never reaches 100 before the task does.
 * A fresh task gets a small head start, and a finished one runs to the end quickly.
 *
 * `null` means no task is running and resets the prediction. A value lower than the previous one
 * starts a new task. On the server and before mount the real value is returned unchanged.
 */
export function usePredictedProgress(
  progress: MaybeRefOrGetter<number | null | undefined>,
): Readonly<Ref<number | null>> {
  const real = () => normalize(toValue(progress));
  const shown = shallowRef<number | null>(real());

  let prediction: ProgressPrediction | null = null;
  let startedAt = 0;
  let mounted = false;

  const raf = useRafFn(() => tick(performance.now()), { immediate: false });

  function tick(at: number) {
    if (!prediction) {
      shown.value = null;
      raf.pause();
      return;
    }

    const position = predictedProgressAt(prediction, at);

    if (position >= prediction.limit - SETTLED) {
      shown.value = prediction.limit;
      raf.pause();
    } else {
      shown.value = position;
    }
  }

  function update(value: number | null) {
    const at = performance.now();

    if (value === null) {
      prediction = null;
      startedAt = at;
    } else {
      prediction = predictProgress(prediction, value, at, startedAt);
      raf.resume();
    }

    tick(at);
  }

  tryOnMounted(() => {
    mounted = true;
    startedAt = performance.now();
    update(real());
  });

  watch(real, (value) => {
    if (mounted) update(value);
    else shown.value = value;
  });

  return readonly(shown);
}

function normalize(value: number | null | undefined): number | null {
  if (value === null || value === undefined || Number.isNaN(value)) return null;
  return Math.min(100, Math.max(0, value));
}

function predictProgress(
  prediction: ProgressPrediction | null,
  real: number,
  at: number,
  startedAt: number,
): ProgressPrediction {
  const last = prediction?.history.at(-1);
  const isContinuing =
    prediction !== null && last !== undefined && real >= last.value;

  const history = isContinuing
    ? [...prediction.history, { value: real, at }].slice(-HISTORY)
    : [{ value: real, at }];

  // A single sample has no rate yet, it's measured from the start of the task
  const first =
    history.length > 1
      ? history[0]
      : {
          value: 0,
          at: prediction ? restartedAt(prediction, at) : startedAt,
        };
  const span = at - first.at;
  const rate = span > 0 ? (real - first.value) / span : 0;

  const from = isContinuing ? predictedProgressAt(prediction, at) : real;
  const startVelocity = isContinuing ? predictedVelocityAt(prediction, at) : 0;

  const done = real >= 100;
  const ceiling = done ? 100 : CEILING;
  const lookahead = done
    ? FINISH
    : Math.max(
        MIN_LOOKAHEAD,
        (span / Math.max(1, history.length - 1)) * LOOKAHEAD,
      );
  const blend = Math.min(MAX_BLEND, lookahead / 4);

  const expected = Math.min(ceiling, real + rate * lookahead);
  const base = Math.max(isContinuing ? expected : real, from);
  const limit = Math.min(ceiling, base + (ceiling - base) * LEAD);
  // A fresh task always moves a little, even before its rate is known
  const fresh = history.length === 1 && !done ? real + HEAD_START : 0;
  const target = Math.min(limit, Math.max(expected, fresh));
  const needed =
    (target - from - (startVelocity * blend) / 2) / (lookahead - blend / 2);
  const least = (rate * MIN_SPEED * (ceiling - from)) / 100;

  return {
    history,
    from,
    at,
    startVelocity,
    velocity: Math.max(0, needed, least),
    lookahead,
    blend,
    limit,
  };
}

/**
 * Position at a moment: eases from the previous speed into the new one, holds it until the
 * lookahead runs out, then keeps going slower and slower towards the limit without reaching it.
 */
function predictedProgressAt(
  prediction: ProgressPrediction,
  at: number,
): number {
  const { from, startVelocity, velocity, lookahead, blend, limit } = prediction;
  const elapsed = Math.max(0, at - prediction.at);

  if (elapsed <= blend) {
    return clamp(
      prediction,
      from +
        startVelocity * elapsed +
        ((velocity - startVelocity) * elapsed ** 2) / (2 * blend),
    );
  }

  const steady = clamp(
    prediction,
    from +
      ((startVelocity + velocity) * blend) / 2 +
      velocity * (Math.min(elapsed, lookahead) - blend),
  );

  if (elapsed <= lookahead || steady >= limit) {
    return steady;
  }

  const room = limit - steady;

  return clamp(
    prediction,
    steady + room * (1 - Math.exp((-velocity * (elapsed - lookahead)) / room)),
  );
}

function predictedVelocityAt(
  prediction: ProgressPrediction,
  at: number,
): number {
  const { startVelocity, velocity, lookahead, blend, limit } = prediction;
  const elapsed = Math.max(0, at - prediction.at);
  const position = predictedProgressAt(prediction, at);

  if (position >= limit) {
    return 0;
  }

  if (elapsed <= blend) {
    return startVelocity + ((velocity - startVelocity) * elapsed) / blend;
  }

  if (elapsed <= lookahead) {
    return velocity;
  }

  const steady = predictedProgressAt(prediction, prediction.at + lookahead);

  return (
    velocity * Math.exp((-velocity * (elapsed - lookahead)) / (limit - steady))
  );
}

/** When a task that started over began, guessed from how long the previous one would have taken. */
function restartedAt(prediction: ProgressPrediction, at: number): number {
  const first = prediction.history[0];
  const last = prediction.history[prediction.history.length - 1];
  const midway = (last.at + at) / 2;

  if (last.at <= first.at || last.value <= first.value) {
    return midway;
  }

  const rate = (last.value - first.value) / (last.at - first.at);

  return Math.min(midway, last.at + (100 - last.value) / rate);
}

function clamp(prediction: ProgressPrediction, position: number): number {
  return Math.max(prediction.from, Math.min(prediction.limit, position));
}
