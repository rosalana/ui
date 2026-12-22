<script setup lang="ts">
import { injectNumberFieldRootContext } from "reka-ui";
import { computed, nextTick } from "vue";
import type { NumberFieldStep } from "./types";

/**
 * Lets the step of the field be a function. Reka only knows a number, so its own stepping by 1 is
 * told how many times to go. Sits around the parts of the field, they read the changed context.
 */
const props = defineProps<{ step?: NumberFieldStep }>();

const root = injectNumberFieldRootContext();
const { handleIncrease, handleDecrease, handleMinMaxValue, isIncreaseDisabled, isDecreaseDisabled } = root;

type Direction = 1 | -1;

/** Home and End take all the steps there are, one that keeps getting smaller would never end. */
const ALL = 1000;

const isEmpty = (value: number | null | undefined): value is null | undefined =>
  value == null || Number.isNaN(value);

/** How far the steps go from the value, a step that would leave the range isn't taken. */
function distance(value: number, direction: Direction, times: number) {
  if (typeof props.step !== "function") return times;

  let at = value;
  for (let taken = 0; taken < times; taken++) {
    const size = props.step(at, direction);
    // Without the noise of decimals, 0.1 + 0.2 would miss a max of 0.3
    const next = Number((at + direction * size).toFixed(10));
    if (!(size > 0) || next > (root.max.value ?? Infinity) || next < (root.min.value ?? -Infinity)) break;
    at = next;
  }
  return Math.abs(at - value);
}

async function go(direction: Direction, times = 1) {
  const step = direction === 1 ? handleIncrease : handleDecrease;
  if (typeof props.step !== "function") return step(times);

  // What was just typed is the value to step from
  const typed = root.inputEl.value?.value;
  if (typed !== undefined && typed !== root.textValue.value) {
    root.applyInputValue(typed);
    await nextTick();
  }

  const value = root.modelValue.value;
  if (isEmpty(value)) return step();

  const size = distance(value, direction, times);
  if (size > 0) step(size);
}

const isStuck = (direction: Direction, otherwise: { value: boolean }) =>
  computed(() => {
    const value = root.modelValue.value;
    return typeof props.step === "function" && !isEmpty(value)
      ? distance(value, direction, 1) === 0
      : otherwise.value;
  });

root.handleIncrease = (times) => void go(1, times);
root.handleDecrease = (times) => void go(-1, times);
root.handleMinMaxValue = (type) => {
  if (typeof props.step !== "function") return handleMinMaxValue(type);
  if (root[type].value !== undefined) void go(type === "max" ? 1 : -1, ALL);
};
root.isIncreaseDisabled = isStuck(1, isIncreaseDisabled);
root.isDecreaseDisabled = isStuck(-1, isDecreaseDisabled);
</script>

<template>
  <slot />
</template>
