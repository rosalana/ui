<script setup lang="ts">
import { computed, ref, useTemplateRef } from "vue";
import { tv } from "tailwind-variants";
import NumberFieldRoller from "../NumberField/NumberFieldRoller.vue";

/**
 * One part of the duration: a number to type and its unit. The digits roll like in UiNumberField,
 * typing shows the plain input instead.
 */
const props = defineProps<{
  /** Null while the whole field is empty. */
  value: number | null;
  /** The unit after the number, in the language of the app. */
  unit: string;
  label: string;
  /** The highest number that fits, Infinity for none. */
  max: number;
  direction: number;
  id?: string;
  disabled?: boolean;
  readonly?: boolean;
}>();

const emit = defineEmits<{
  /** A number was typed, null when it was deleted. */
  type: [value: number | null];
  step: [direction: 1 | -1];
  /** Go to the part before or after. */
  move: [direction: 1 | -1];
  limit: [edge: "min" | "max"];
  paste: [event: ClipboardEvent];
  active: [];
  leave: [];
}>();

const segment = tv({
  slots: {
    root: "flex items-baseline gap-1 rounded-md px-1 transition-colors duration-150 focus-within:bg-muted",
    box: "relative inline-flex h-[1lh] min-w-[1ch] justify-center",
    sizer: "invisible whitespace-pre tabular-nums",
    input: [
      "absolute inset-0 w-full min-w-0 bg-transparent p-0 text-center text-sm tabular-nums text-foreground outline-none",
      "placeholder:text-theme disabled:cursor-not-allowed",
    ],
    roller: "pointer-events-none",
    unit: "select-none text-theme",
  },
  variants: {
    // The rolling digits stand in for the input's own text, the caret and selection go with it
    rolling: { true: { input: "text-transparent caret-transparent selection:bg-transparent" } },
  },
});

const input = useTemplateRef<HTMLInputElement>("input");
/** What is being typed, undefined when nobody types. */
const draft = ref<string>();

const text = computed(() => draft.value ?? (props.value === null ? "" : String(props.value)));
const rolling = computed(() => draft.value === undefined && text.value !== "");
const styles = computed(() => segment({ rolling: rolling.value }));

function focus() {
  input.value?.focus();
  input.value?.select();
}
defineExpose({ focus });

function onInput(event: Event) {
  const el = event.target as HTMLInputElement;
  const goesOn = /[:.,\s]/.test(el.value);
  let digits = el.value.replace(/\D/g, "").replace(/^0+(?=\d)/, "").slice(0, 5);

  if (Number(digits) > props.max) digits = String(props.max);

  // Written back by hand, Vue doesn't touch an input whose value it already knows
  el.value = digits;
  draft.value = digits;
  emit("type", digits === "" ? null : Number(digits));

  // Nothing more fits: two digits, or one like 7 that no other can follow
  const isFull = digits !== "" && Number(digits) * 10 > props.max;
  if (goesOn || isFull) emit("move", 1);
}

function onKeydown(event: KeyboardEvent) {
  const el = event.target as HTMLInputElement;
  // Nobody types, so there is no caret to move through the digits
  const all = draft.value === undefined || (el.selectionStart === 0 && el.selectionEnd === el.value.length);

  const act = (action: () => void) => {
    event.preventDefault();
    action();
  };
  const step = (direction: 1 | -1) =>
    act(() => {
      draft.value = undefined;
      emit("step", direction);
    });

  if (event.key === "ArrowUp") step(1);
  else if (event.key === "ArrowDown") step(-1);
  else if (event.key === "Home" || event.key === "End")
    act(() => {
      draft.value = undefined;
      emit("limit", event.key === "Home" ? "min" : "max");
    });
  else if (event.key === "ArrowLeft" && (all || el.selectionEnd === 0)) act(() => emit("move", -1));
  else if (event.key === "ArrowRight" && (all || el.selectionStart === el.value.length)) act(() => emit("move", 1));
  else if (event.key === "Backspace" && el.value === "") act(() => emit("move", -1));
  // Enter submits the form with a value within the limits
  else if (event.key === "Enter") onBlur();
}

function onPaste(event: ClipboardEvent) {
  emit("paste", event);
  // The field took it as a whole duration
  if (event.defaultPrevented) draft.value = undefined;
}

function onBlur() {
  draft.value = undefined;
  emit("leave");
}

function onClick(event: MouseEvent) {
  if (event.target !== input.value || draft.value === undefined) focus();
}
</script>

<template>
  <!-- The unit belongs to the number, a click on it goes there too -->
  <span data-slot="duration-input-segment" :class="styles.root()" @click="onClick">
    <span :class="styles.box()">
      <span v-if="rolling" :class="styles.roller()">
        <NumberFieldRoller :text="text" :direction="direction" />
      </span>
      <span v-else aria-hidden="true" :class="styles.sizer()">{{ text || "0" }}</span>
      <input
        :id="id"
        ref="input"
        type="text"
        role="spinbutton"
        inputmode="numeric"
        autocomplete="off"
        placeholder="0"
        :class="styles.input()"
        :value="text"
        :aria-label="label"
        :aria-valuenow="value ?? undefined"
        :aria-valuetext="value === null ? undefined : `${value} ${unit}`"
        :disabled="disabled"
        :readonly="readonly"
        @input="onInput"
        @keydown="onKeydown"
        @paste="onPaste"
        @focus="emit('active')"
        @blur="onBlur"
      />
    </span>
    <span aria-hidden="true" :class="styles.unit()">{{ unit }}</span>
  </span>
</template>
