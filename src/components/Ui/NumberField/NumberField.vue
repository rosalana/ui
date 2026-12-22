<script setup lang="ts">
import type { NumberFieldRootEmits, NumberFieldRootProps } from "reka-ui";
import { NumberFieldRoot, useForwardPropsEmits } from "reka-ui";
import { computed, provide, toRef } from "vue";
import { tv, type ClassValue, type VariantProps } from "tailwind-variants";
import NumberFieldDecrement from "./NumberFieldDecrement.vue";
import NumberFieldIncrement from "./NumberFieldIncrement.vue";
import NumberFieldInput from "./NumberFieldInput.vue";
import NumberFieldStepper from "./NumberFieldStepper.vue";
import type { NumberFieldStep } from "./types";
import { useLocale } from "../../../composables/useLocale";

// Same frame as UiInput
const numberField = tv({
  base: [
    "flex h-9 w-full items-center gap-1 rounded-xl border border-border bg-background px-1 text-sm text-foreground",
    "shadow-[0_2px_8px_-3px,0_4px_20px_-4px] shadow-muted/40",
    "hover:shadow-muted dark:shadow-muted/20 dark:hover:shadow-muted/80",
    "transition-shadow duration-200 ease-out",
    "focus-within:ring-1 focus-within:ring-ring",
    "data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50",
  ],
  variants: {
    variant: {
      default: "",
      destructive: "border-destructive focus-within:ring-destructive",
    },
  },
  defaultVariants: {
    variant: "default",
  },
});

type NumberFieldVariants = VariantProps<typeof numberField>;

interface Props extends Omit<NumberFieldRootProps, "step"> {
  variant?: NumberFieldVariants["variant"];
  /**
   * How much the buttons, the arrow keys and the wheel change the value. A function gets the value
   * and the direction (1 or -1) and returns the size of that step, min and max still apply.
   */
  step?: NumberFieldStep;
  /** Whether a number can be typed. When not, only the buttons, the arrow keys and the wheel change it. */
  editable?: boolean;
  placeholder?: string;
  class?: ClassValue;
}

const props = withDefaults(defineProps<Props>(), {
  variant: "default",
  editable: true,
  focusOnChange: true,
});

const emit = defineEmits<NumberFieldRootEmits>();

const delegated = computed(() => {
  const { class: _, variant, editable, placeholder, step, ...rest } = props;
  // The stepper takes care of a function, typed numbers don't snap to it
  const stepping = typeof step === "function" ? { step: 1, stepSnapping: false } : step === undefined ? {} : { step };
  return { ...rest, ...stepping, focusOnChange: false };
});

const forwarded = useForwardPropsEmits(delegated, emit);

provide("numberFieldEditable", toRef(props, "editable"));

/**
 * After a click on a button the arrow keys go on from there. Not after a touch, focusing the input
 * would open the keyboard of the phone.
 */
function focusInput(event: PointerEvent) {
  if (!props.focusOnChange || event.pointerType !== "mouse" || event.button !== 0) return;

  const button = (event.target as Element).closest("[data-slot=number-field-increment], [data-slot=number-field-decrement]");
  if (!button) return;

  (event.currentTarget as Element).querySelector<HTMLInputElement>("[data-slot=number-field-input]")?.focus();
}

// The app locale unless the `locale` prop overrides it
const { locale } = useLocale(() => props.locale);
</script>

<template>
  <NumberFieldRoot
    v-slot="slotProps"
    data-slot="number-field"
    v-bind="forwarded"
    :locale="locale"
    :class="numberField({ variant, class: props.class })"
    @pointerdown="focusInput"
  >
    <NumberFieldStepper :step="step">
      <slot v-bind="slotProps">
        <slot name="decrement">
          <NumberFieldDecrement />
        </slot>
        <slot name="input">
          <NumberFieldInput :placeholder="placeholder" />
        </slot>
        <slot name="increment">
          <NumberFieldIncrement />
        </slot>
      </slot>
    </NumberFieldStepper>
  </NumberFieldRoot>
</template>
