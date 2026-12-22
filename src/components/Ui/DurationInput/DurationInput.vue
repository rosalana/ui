<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, ref, watch } from "vue";
import { tv, type ClassValue, type VariantProps } from "tailwind-variants";
import { UiIcon } from "../../index";
import { useLocale } from "../../../composables/useLocale";
import type { NumberFieldStep } from "../NumberField/types";
import DurationInputSegment from "./DurationInputSegment.vue";

// Same frame and buttons as UiNumberField
const durationInput = tv({
  slots: {
    root: [
      "flex h-9 w-full items-center gap-1 rounded-xl border border-border bg-background px-1 text-sm text-foreground",
      "shadow-[0_2px_8px_-3px,0_4px_20px_-4px] shadow-muted/40",
      "hover:shadow-muted dark:shadow-muted/20 dark:hover:shadow-muted/80",
      "transition-shadow duration-200 ease-out",
      "focus-within:ring-1 focus-within:ring-ring",
    ],
    parts: "flex h-full min-w-0 flex-1 cursor-text items-center justify-center whitespace-nowrap",
    button: [
      "cursor-pointer inline-flex size-7 shrink-0 items-center justify-center rounded-lg text-theme hover:text-foreground",
      "border border-transparent transition-all duration-200 ease-out select-none touch-manipulation",
      "hover:bg-muted hover:border-border/40 active:scale-[0.92]",
      "disabled:pointer-events-none disabled:opacity-40",
      "[&_[data-slot=icon]]:pointer-events-none [&_[data-slot=icon]:not([class*='size-'])]:size-4",
    ],
  },
  variants: {
    variant: {
      default: "",
      destructive: { root: "border-destructive focus-within:ring-destructive" },
    },
    disabled: {
      true: { root: "cursor-not-allowed opacity-50", parts: "cursor-not-allowed" },
    },
  },
  defaultVariants: { variant: "default" },
});

type DurationInputVariants = VariantProps<typeof durationInput>;

interface Props {
  /** The shortest duration in seconds. */
  min?: number;
  /** The longest duration in seconds. */
  max?: number;
  /**
   * How many seconds the buttons and the arrow keys change the value. A function gets the value and
   * the direction (1 or -1) and returns the size of that step. A step past min or max isn't taken.
   * Without it they change the part the user is in by one.
   */
  step?: NumberFieldStep;
  /** Whether days can show once the duration has some. When not, the hours go over 23. */
  days?: boolean;
  /** Whether hours can show once the duration has some. When not, the minutes go over 59. */
  hours?: boolean;
  /** Whether minutes show. */
  minutes?: boolean;
  /** Whether seconds show. The ones the value has stay in it. */
  seconds?: boolean;
  disabled?: boolean;
  readonly?: boolean;
  /** Sends the seconds with a native form submit. */
  name?: string;
  id?: string;
  /** Overrides the app locale (`useLocale()`) for this input. */
  locale?: string;
  variant?: DurationInputVariants["variant"];
  class?: ClassValue;
}

const props = withDefaults(defineProps<Props>(), {
  min: 0,
  days: true,
  hours: true,
  minutes: true,
  seconds: true,
  variant: "default",
});

/** Seconds, null while the field is empty. */
const model = defineModel<number | null>({ default: null });

const { locale, t } = useLocale(() => props.locale);

const styles = computed(() => durationInput({ variant: props.variant, disabled: props.disabled }));

const PARTS = {
  day: { size: 86400, label: "durationInput.days" },
  hour: { size: 3600, label: "timePicker.hours" },
  minute: { size: 60, label: "timePicker.minutes" },
  second: { size: 1, label: "timePicker.seconds" },
} as const;
type Unit = keyof typeof PARTS;

const total = computed(() => (model.value == null || Number.isNaN(model.value) ? null : model.value));

/** The part the user is in. */
const active = ref<Unit>();
/** A number is being typed, the parts stay as they are until it is whole. */
const typing = ref(false);

/** The parts the app lets show, from the biggest. */
const allowed = computed<Unit[]>(() => {
  const units = (Object.keys(PARTS) as Unit[]).filter((unit) => props[`${unit}s`]);
  return units.length ? units : ["second"];
});

/**
 * The parts that show: the two smallest ones, so there is always something to type into, and the
 * bigger ones once the duration reaches them. The one the user is in doesn't go away under them.
 */
const units = computed<Unit[]>((previous) => {
  if (typing.value && previous) return previous;

  const reached = Math.max(total.value ?? 0, active.value ? PARTS[active.value].size : 0);
  return allowed.value.filter(
    (unit, index) => index >= allowed.value.length - 2 || PARTS[unit].size <= reached,
  );
});

/** How many of a part fit into the one before it, the first part has no end. */
function countIn(unit: Unit) {
  const before = units.value[units.value.indexOf(unit) - 1];
  return before ? PARTS[before].size / PARTS[unit].size : Infinity;
}

/** The number of a part, the first one takes everything above it. */
function numberOf(unit: Unit, seconds: number) {
  const count = Math.floor(seconds / PARTS[unit].size);
  const limit = countIn(unit);
  return limit === Infinity ? count : count % limit;
}

function unitText(unit: Unit, value: number) {
  const parts = new Intl.NumberFormat(locale.value, { style: "unit", unit, unitDisplay: "short" }).formatToParts(value);
  return parts.find((part) => part.type === "unit")?.value ?? unit;
}

const parts = computed(() =>
  units.value.map((unit) => {
    const value = total.value === null ? null : numberOf(unit, total.value);
    return {
      unit,
      value,
      text: unitText(unit, value ?? 0),
      label: t(PARTS[unit].label),
      max: Math.min(countIn(unit) - 1, Math.floor((props.max ?? Infinity) / PARTS[unit].size)),
    };
  }),
);

/** Which way the digits roll. */
const direction = ref(1);
watch(total, (value, previous) => (direction.value = (value ?? 0) >= (previous ?? 0) ? 1 : -1), { flush: "sync" });

const clamp = (seconds: number) => Math.min(Math.max(seconds, props.min), props.max ?? Infinity);

// ---------------------------------------------------------------- Typing

/** Typing can pass through a number out of the limits, leaving the field puts it back. */
function type(unit: Unit, value: number | null) {
  typing.value = true;

  const current = total.value ?? 0;
  const next = current + ((value ?? 0) - numberOf(unit, current)) * PARTS[unit].size;
  model.value = value === null && next === 0 ? null : next;
}

function leave() {
  active.value = undefined;
  typing.value = false;
  if (total.value !== null && total.value !== clamp(total.value)) model.value = clamp(total.value);
}

/** A whole duration like `32:15` fills all the parts, a single number only the one it goes to. */
function paste(event: ClipboardEvent) {
  if (props.disabled || props.readonly) return;

  const numbers = event.clipboardData?.getData("text").match(/\d+/g)?.map(Number) ?? [];
  if (numbers.length < 2 || numbers.length > 3) return;

  event.preventDefault();
  typing.value = false;
  model.value = clamp(numbers.reduce((seconds, number) => seconds * 60 + number, 0));
}

// ---------------------------------------------------------------- Moving between the parts

type Segment = InstanceType<typeof DurationInputSegment>;
const segments = new Map<Unit, Segment>();

function keep(unit: Unit, segment: unknown) {
  if (segment) segments.set(unit, segment as Segment);
  else segments.delete(unit);
}

function move(unit: Unit, by: 1 | -1) {
  const target = units.value[units.value.indexOf(unit) + by];
  // The number just typed is rendered first, the selection would be lost with it
  if (target) void nextTick(() => segments.get(target)?.focus());
}

/** A click next to the numbers goes to the first one. */
function focusFirst(event: MouseEvent) {
  if (event.target === event.currentTarget) segments.get(units.value[0])?.focus();
}

// ---------------------------------------------------------------- Stepping

/** The part to step when the user is in none. */
const usual = computed<Unit>(() => (units.value.includes("minute") ? "minute" : units.value.at(-1)!));

/** Where a step leads, the same value when there is nowhere to go. */
function next(by: 1 | -1, unit: Unit) {
  const value = total.value ?? 0;
  if (props.disabled || props.readonly) return value;
  if (props.step === undefined) return clamp(value + by * PARTS[unit].size);

  const size = typeof props.step === "function" ? props.step(value, by) : props.step;
  const stepped = value + by * size;
  return size > 0 && stepped === clamp(stepped) ? stepped : value;
}

const canStep = (by: 1 | -1) => next(by, active.value ?? usual.value) !== (total.value ?? 0);

/** Seconds run over into minutes and so on. */
function step(by: 1 | -1, unit: Unit = active.value ?? usual.value) {
  typing.value = false;
  const stepped = next(by, unit);
  if (stepped !== (total.value ?? 0)) model.value = stepped;
}

function limit(edge: "min" | "max") {
  if (props.disabled || props.readonly) return;
  typing.value = false;
  if (edge === "min") model.value = props.min;
  else if (props.max !== undefined) model.value = props.max;
}

let holding: ReturnType<typeof setTimeout> | undefined;
const release = () => clearTimeout(holding);
onBeforeUnmount(release);

function press(event: PointerEvent, by: 1 | -1) {
  if (event.button !== 0) return;
  // Keeps the part the user is in
  event.preventDefault();

  // On a touch it would open the keyboard
  if (event.pointerType === "mouse" && !active.value) segments.get(usual.value)?.focus();

  const repeat = (delay: number) => {
    step(by);
    holding = setTimeout(() => repeat(60), delay);
  };
  release();
  window.addEventListener("pointerup", release, { once: true });
  window.addEventListener("pointercancel", release, { once: true });
  repeat(400);
}
</script>

<template>
  <div
    data-slot="duration-input"
    role="group"
    :data-disabled="disabled ? '' : undefined"
    :class="styles.root({ class: props.class })"
  >
    <button
      type="button"
      tabindex="-1"
      data-slot="duration-input-decrement"
      :aria-label="t('durationInput.decrease')"
      :disabled="!canStep(-1)"
      :class="styles.button()"
      @pointerdown="press($event, -1)"
      @contextmenu.prevent
    >
      <UiIcon name="lucide:minus" />
    </button>

    <div :class="styles.parts()" @click="focusFirst">
      <DurationInputSegment
        v-for="(part, index) in parts"
        :id="index === 0 ? id : undefined"
        :key="part.unit"
        :ref="(segment) => keep(part.unit, segment)"
        :value="part.value"
        :unit="part.text"
        :label="part.label"
        :max="part.max"
        :direction="direction"
        :disabled="disabled"
        :readonly="readonly"
        @type="type(part.unit, $event)"
        @step="step($event, part.unit)"
        @move="move(part.unit, $event)"
        @limit="limit"
        @paste="paste"
        @active="active = part.unit"
        @leave="leave"
      />
    </div>

    <button
      type="button"
      tabindex="-1"
      data-slot="duration-input-increment"
      :aria-label="t('durationInput.increase')"
      :disabled="!canStep(1)"
      :class="styles.button()"
      @pointerdown="press($event, 1)"
      @contextmenu.prevent
    >
      <UiIcon name="lucide:plus" />
    </button>

    <input v-if="name" type="hidden" :name="name" :value="total ?? ''" :disabled="disabled" />
  </div>
</template>
