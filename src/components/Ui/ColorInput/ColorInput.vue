<script setup lang="ts">
import { computed, ref, watch } from "vue";
import { AnimatePresence, motion } from "motion-v";
import { tv, type ClassValue, type VariantProps } from "tailwind-variants";
import { UiButton, UiIcon } from "../../index";
import Popover from "../Popover/Popover.vue";
import PopoverAnchor from "../Popover/PopoverAnchor.vue";
import PopoverTrigger from "../Popover/PopoverTrigger.vue";
import PopoverContent from "../Popover/PopoverContent.vue";
import ColorPicker from "../ColorPicker/ColorPicker.vue";
import { useLocale } from "../../../composables/useLocale";
import {
  formatPublic,
  parseColor,
  type PublicColorFormat,
} from "../../../composables/useColorConverter";

// Same frame as UiInput and UiDateInput
const colorInput = tv({
  base: [
    "flex h-9 w-full items-center gap-2 rounded-xl border border-border bg-background pl-3 pr-1 text-sm text-foreground",
    "shadow-[0_2px_8px_-3px,0_4px_20px_-4px] shadow-muted/40",
    "hover:shadow-muted dark:shadow-muted/20 dark:hover:shadow-muted/80",
    "transition-shadow duration-200 ease-out",
    "focus-within:ring-1 focus-within:ring-ring",
  ],
  variants: {
    variant: {
      default: "",
      destructive: "border-destructive focus-within:ring-destructive",
    },
    disabled: {
      true: "cursor-not-allowed opacity-50",
    },
    // Without typing the whole field is the trigger, so it looks and presses like UiSelect's
    pickOnly: {
      true: "cursor-pointer hover:bg-muted active:scale-[0.99] transition-all [&_input]:cursor-pointer",
    },
  },
  defaultVariants: {
    variant: "default",
  },
});

const colorInputSwatch = tv({
  base: [
    "size-4.5 shrink-0 rounded-md outline-none",
    "cursor-pointer transition-transform duration-150 active:scale-[0.85]",
    "disabled:pointer-events-none",
  ],
  variants: {
    // No color yet: the checkerboard of a see-through color, in the theme's colors
    empty: {
      true: [
        "ring-1 ring-inset ring-border",
        "bg-[repeating-conic-gradient(var(--color-border)_0%_25%,var(--color-background)_0%_50%)] bg-size-[8px_8px]",
      ],
    },
  },
});

type ColorInputVariants = VariantProps<typeof colorInput>;

interface Props {
  /** A CSS color in any supported format (hex, rgb, hsl, oklch), or `null` while empty. */
  modelValue?: string | null;
  /** Format of the emitted string. A value typed in another format is converted to it. */
  format?: PublicColorFormat;
  /** Opacity slider in the picker. Off, every color is opaque. */
  alpha?: boolean;
  /** Colors to pick with one click in the picker, see UiColorPicker. */
  presets?: string[];
  /** The area and the sliders in the picker. Off, only the presets can be picked. */
  spectrum?: boolean;
  /** Shown while there is no color. Defaults to the "Pick a color" text of the app locale. */
  placeholder?: string;
  disabled?: boolean;
  readonly?: boolean;
  required?: boolean;
  /** Sends the value with a native form submit. */
  name?: string;
  id?: string;
  variant?: ColorInputVariants["variant"];
  showClear?: boolean;
  /**
   * Typing a color into the field. Off, the color is only picked in the popover, which opens on a
   * click anywhere in the field (or Enter / Space / ↓).
   */
  manual?: boolean;
  class?: ClassValue;
}

const props = withDefaults(defineProps<Props>(), {
  modelValue: null,
  format: "hex",
  alpha: true,
  presets: () => [],
  spectrum: true,
  disabled: false,
  readonly: false,
  required: false,
  variant: "default",
  showClear: false,
  manual: true,
});

const emit = defineEmits<{ "update:modelValue": [value: string | null] }>();

const { t } = useLocale();

/* ---------------------------------------------------------------- value */

// Its own copy, so the input also works without v-model
const value = ref<string | null>(props.modelValue);
watch(
  () => props.modelValue,
  (next) => (value.value = next),
);

function set(next: string | null) {
  value.value = next;
  emit("update:modelValue", next);
}

const rgba = computed(() => (value.value ? parseColor(value.value) : null));

/** The value written in `format`, the way the field shows it. */
const formatted = computed(() => (rgba.value ? formatPublic(rgba.value, props.format) : ""));

const preview = computed(() => {
  if (!rgba.value) return undefined;
  const { r, g, b, a } = rgba.value;
  return `rgba(${r}, ${g}, ${b}, ${a})`;
});

/* ---------------------------------------------------------------- typing */

const text = ref(formatted.value);
let typing = false;

watch(formatted, (next) => {
  if (!typing) text.value = next;
});

function onFocus() {
  typing = true;
}

function onBlur() {
  typing = false;
  commit();
}

/** Takes the typed text, or puts the last valid color back when it can't be read. */
function commit() {
  const typed = text.value.trim();
  if (!typed) {
    if (value.value !== null) set(null);
    return;
  }
  // "3b82f6" is a hex without its #
  const parsed = parseColor(/^[0-9a-f]{3,8}$/i.test(typed) ? `#${typed}` : typed);
  if (!parsed) {
    text.value = formatted.value;
    return;
  }
  const next = formatPublic(props.alpha ? parsed : { ...parsed, a: 1 }, props.format);
  text.value = next;
  if (next !== formatted.value) set(next);
}

/* ---------------------------------------------------------------- popover */

const open = ref(false);

const pickOnly = computed(() => !props.manual && !props.disabled && !props.readonly);
const locked = computed(() => props.disabled || props.readonly);

/*
 * Pressing the field or the swatch while the popover is open first closes it (outside
 * pointerdown), then the click would open it again. The state from before the press makes it a toggle.
 */
let openBeforePress = false;

function onFieldPointerDown() {
  openBeforePress = open.value;
}

function onFieldClick(event: MouseEvent) {
  if (!pickOnly.value) return;
  // The buttons inside do their own thing
  if ((event.target as HTMLElement).closest("button")) return;
  open.value = !openBeforePress;
}

function onFieldKeydown(event: KeyboardEvent) {
  if (!pickOnly.value || !["Enter", " ", "ArrowDown"].includes(event.key)) return;
  event.preventDefault();
  open.value = true;
}

function onSwatchClick() {
  if (!locked.value) open.value = !openBeforePress;
}

// With only presets a pick is the whole choice, like a day in UiDateInput's calendar
function onPick(next: string) {
  set(next);
  if (!props.spectrum) open.value = false;
}

/* ---------------------------------------------------------------- clear */

const canClear = computed(() => props.showClear && value.value !== null && !locked.value);
</script>

<template>
  <Popover v-model:open="open">
    <PopoverAnchor as-child>
      <div
        data-slot="color-input"
        :class="colorInput({ variant, disabled, pickOnly, class: props.class })"
        @pointerdown="onFieldPointerDown"
        @click="onFieldClick"
        @keydown="onFieldKeydown"
      >
        <!-- The color, opens the picker too -->
        <button
          type="button"
          tabindex="-1"
          :aria-label="t('colorInput.open')"
          :disabled="locked"
          :class="colorInputSwatch({ empty: !preview })"
          :style="preview ? { background: preview } : undefined"
          @click="onSwatchClick"
        />

        <input
          :id="id"
          v-model="text"
          type="text"
          autocomplete="off"
          spellcheck="false"
          :placeholder="props.placeholder ?? t('colorInput.placeholder')"
          :disabled="disabled"
          :readonly="readonly || !manual"
          :required="required"
          class="min-w-0 flex-1 bg-transparent font-mono text-xs outline-none placeholder:font-sans placeholder:text-sm placeholder:text-theme disabled:cursor-not-allowed"
          :class="!manual && 'caret-transparent select-none'"
          @focus="onFocus"
          @blur="onBlur"
          @keydown.enter.prevent="commit"
        />

        <!-- Actions, same buttons as UiDateInput -->
        <div class="flex shrink-0 items-center">
          <AnimatePresence>
            <motion.div
              v-if="canClear"
              :initial="{ opacity: 0, scale: 0.5, rotate: -45 }"
              :animate="{ opacity: 1, scale: 1, rotate: 0 }"
              :exit="{ opacity: 0, scale: 0.5, rotate: 45 }"
              :transition="{ type: 'spring', stiffness: 300, damping: 20 }"
            >
              <UiButton
                variant="clear"
                size="icon-sm"
                type="button"
                tabindex="-1"
                :aria-label="t('colorInput.clear')"
                class="size-7 text-theme hover:text-destructive"
                @click="set(null)"
              >
                <UiIcon name="lucide:x" class="size-4" />
              </UiButton>
            </motion.div>
          </AnimatePresence>

          <PopoverTrigger as-child :disabled="locked">
            <UiButton
              variant="clear"
              size="icon-sm"
              type="button"
              :aria-label="t('colorInput.open')"
              class="size-7 text-theme hover:text-foreground"
              :disabled="locked"
            >
              <UiIcon name="lucide:swatch-book" class="size-4" />
            </UiButton>
          </PopoverTrigger>
        </div>

        <!-- Native form submit -->
        <input v-if="name" type="hidden" :name="name" :value="formatted" />
      </div>
    </PopoverAnchor>

    <PopoverContent align="start" class="w-auto p-0">
      <ColorPicker
        data-slot="color-input-popover"
        :model-value="value"
        :format="format"
        :alpha="alpha"
        :presets="presets"
        :spectrum="spectrum"
        @update:model-value="onPick"
      />
    </PopoverContent>
  </Popover>
</template>
