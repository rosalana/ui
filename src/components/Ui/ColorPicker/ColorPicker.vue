<script setup lang="ts">
import {
  ColorAreaArea,
  ColorAreaRoot,
  ColorAreaThumb,
  type Color,
} from "reka-ui";
import { computed, onBeforeUnmount, ref, useTemplateRef, watch } from "vue";
import { animate, motion, motionValue } from "motion-v";
import { tv, type ClassValue } from "tailwind-variants";
import { useLocale } from "../../../composables/useLocale";
import {
  formatPublic,
  hsvaToRgba,
  parseColor,
  rgbaToHsva,
  type HSVA,
  type PublicColorFormat,
  type RGBA,
} from "../../../composables/useColorConverter";
import { resolvePreset } from "./presets";
import UiSlider from "../Slider/Slider.vue";
import {
  DRAG_THRESHOLD_PX,
  GLIDE,
  THUMB_DOT_SPRING,
  THUMB_PX,
  thumbDot,
  thumbDotScale,
  thumbFrame,
} from "../Slider/thumb";

const colorPicker = tv({
  base: "flex w-56 flex-col gap-3 p-3 select-none",
});

const colorPickerArea = tv({
  base: [
    "relative h-36 w-full cursor-crosshair rounded-xl outline-none",
    "shadow-[inset_0_0_0_1px_rgb(0_0_0/0.08)]",
    "data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
  ],
});

const colorPickerPresets = tv({
  base: "grid grid-cols-8 justify-items-center gap-y-2 outline-none",
});

// Looks and presses like a UiRadioGroup item, with its color for the fill
const colorPickerPreset = tv({
  base: [
    // Whole pixels, so the dot sits exactly in the middle
    "relative inline-flex size-5 shrink-0 cursor-pointer rounded-full border border-border outline-none",
    "shadow-[0_2px_4px_-3px,0_4px_10px_-4px] shadow-black/15",
    "hover:border-(--preset)/40 hover:shadow-(--preset) aria-pressed:border-(--preset) aria-pressed:shadow-(--preset)",
    "transition-all duration-150 active:scale-[0.90]",
    // Keyboard focus ringed in the preset's own color
    "ring-offset-2 ring-offset-background focus-visible:ring-2 focus-visible:ring-(--preset)/50",
    "disabled:pointer-events-none disabled:opacity-50",
  ],
});

/** The dot of a picked preset. */
const colorPickerPresetDot = tv({
  base: "absolute inset-0 m-auto block size-2 rounded-full bg-background",
});

/** The color disc: small inside the ring, grows a bit on hover and fills the whole preset once picked. */
function presetFillScale(index: number, picked: boolean) {
  if (picked) return 1;
  return hoveredPreset.value === index ? 0.72 : 0.6;
}

// A taller track than UiSlider's, the color needs room to show
const colorPickerSlider = tv({
  base: "[&_[data-slot=slider-track]]:h-3",
});

/** The checkerboard under a see-through color, in the theme's colors like UiColorInput's empty preview. */
const CHECKERBOARD = "repeating-conic-gradient(var(--color-border) 0% 25%, var(--color-background) 0% 50%) 0 0 / 8px 8px";

/**
 * A color stop at `fraction` of the way between the thumb's centers at both ends, so the color
 * under the thumb is the value it stands for.
 */
const stop = (fraction: number) => `calc(${THUMB_PX / 2}px + (100% - ${THUMB_PX}px) * ${fraction})`;

const HUE_TRACK = `linear-gradient(to right, ${["#f00", "#ff0", "#0f0", "#0ff", "#00f", "#f0f", "#f00"]
  .map((color, index) => `${color} ${stop(index / 6)}`)
  .join(", ")})`;

interface Props {
  /** A CSS color in any supported format (hex, rgb, hsl, oklch). Picking writes it in `format`. */
  modelValue?: string | null;
  /** Format of the emitted string. */
  format?: PublicColorFormat;
  /** Slider for the opacity. Off, every picked color is opaque. */
  alpha?: boolean;
  /**
   * Colors to pick with one click, under the sliders. Any CSS color (hex, rgb, hsl, oklch) or a
   * Tailwind color (`blue` is `blue-500`, `blue-300`). A picked preset is written in `format`.
   */
  presets?: string[];
  /** The area and the sliders to pick any color. Off, only the presets can be picked. */
  spectrum?: boolean;
  disabled?: boolean;
  class?: ClassValue;
}

const props = withDefaults(defineProps<Props>(), {
  modelValue: null,
  format: "hex",
  alpha: true,
  presets: () => [],
  spectrum: true,
  disabled: false,
});

const emit = defineEmits<{ "update:modelValue": [value: string] }>();

const { t } = useLocale();

/*
 * The hue lives here and not in the string: black, white and grays have none, so reading it back
 * from "#000000" would throw the hue slider to red every time the brightness hits zero.
 */
const hsva = ref<HSVA>({ h: 0, s: 0, v: 100, a: 1 });

/** What the picker emitted last, so its echo through v-model doesn't reset the hue. */
let lastEmitted: string | null = null;

watch(
  () => props.modelValue,
  (value) => {
    if (!value || value === lastEmitted) return;
    const rgba = parseColor(value);
    if (!rgba) return;
    const next = rgbaToHsva(rgba);
    // A gray keeps the hue the user had
    hsva.value = { ...next, h: next.s > 0 ? next.h : hsva.value.h };
  },
  { immediate: true },
);

/** A color written the way the picker emits it. */
const serialize = (color: HSVA) => {
  const rgba = hsvaToRgba(color);
  return formatPublic(props.alpha ? rgba : { ...rgba, a: 1 }, props.format);
};

/** Picked something since it mounted, used when there's no v-model to tell. */
const picked = ref(false);

function update(change: Partial<HSVA>) {
  picked.value = true;
  hsva.value = { ...hsva.value, ...change };
  lastEmitted = serialize(hsva.value);
  emit("update:modelValue", lastEmitted);
}

/* ---------------------------------------------------------------- presets */

/**
 * Resolved and written the same way as everything the picker emits, so the current color and the
 * preset it came from compare as equal strings. Duplicates and colors it can't read drop out.
 */
const presetItems = computed(() => {
  const items = new Map<string, HSVA>();
  for (const preset of props.presets) {
    const rgba = resolvePreset(preset);
    if (!rgba) continue;
    const color = rgbaToHsva(props.alpha ? rgba : ({ ...rgba, a: 1 } as RGBA));
    items.set(serialize(color), color);
  }
  return [...items].map(([value, color]) => ({ value, color }));
});

// Without a color yet nothing is picked, not even the white the picker starts from
const current = computed(() => (props.modelValue || picked.value ? serialize(hsva.value) : undefined));

function pickPreset(color: HSVA) {
  // A gray keeps the hue the user had
  update({ ...color, h: color.s > 0 ? color.h : hsva.value.h });
}

/*
 * One tab stop for the whole row (the picked preset, or the first one), the arrows move between
 * them and Enter / Space picks. Only moving the focus, never picking on its own, so the focus
 * stays wherever the user is, the area thumb included.
 */
const presetButtons = useTemplateRef<HTMLButtonElement[]>("presetButton");
const focusedPreset = ref<number | null>(null);
const hoveredPreset = ref<number | null>(null);
const COLUMNS = 8;

const tabStop = computed(() => {
  if (focusedPreset.value !== null) return focusedPreset.value;
  const index = presetItems.value.findIndex((item) => item.value === current.value);
  return index === -1 ? 0 : index;
});

function onPresetKeydown(event: KeyboardEvent, index: number) {
  const last = presetItems.value.length - 1;
  const target = {
    ArrowRight: index + 1,
    ArrowLeft: index - 1,
    ArrowDown: index + COLUMNS,
    ArrowUp: index - COLUMNS,
    Home: 0,
    End: last,
  }[event.key];
  if (target === undefined) return;
  event.preventDefault();
  presetButtons.value?.[Math.min(Math.max(target, 0), last)]?.focus();
}

/* ---------------------------------------------------------------- area */

const hsb = computed<Color>(() => ({
  space: "hsb",
  h: hsva.value.h,
  s: hsva.value.s,
  b: hsva.value.v,
  alpha: hsva.value.a,
}));

// Painted from our hue, reka-ui's own background loses it on grays
const areaBackground = computed(() => ({
  background: `linear-gradient(to top, #000, transparent), linear-gradient(to right, #fff, hsl(${hsva.value.h}, 100%, 50%))`,
}));

// The area only sets saturation and brightness, the hue stays as it is here
const onArea = (color: Color) => {
  if (color.space === "hsb") update({ s: color.s, v: color.b });
};

/*
 * The area thumb moves like UiSlider's: it glides over to a click or a key press and follows a
 * drag 1:1. reka-ui places it with an inline style that jumps, the motion values override it.
 */
const pressing = ref(false);
const dragging = ref(false);
const hovered = ref(false);
/** Cleared by the pointer, set again by the keyboard or once focus leaves the area. */
const keyboardFocus = ref(true);
let pressStart = { x: 0, y: 0 };

function onAreaPointerDown(event: PointerEvent) {
  if (props.disabled) return;
  pressing.value = true;
  dragging.value = false;
  keyboardFocus.value = false;
  pressStart = { x: event.clientX, y: event.clientY };
}

function onAreaPointerMove(event: PointerEvent) {
  if (!pressing.value || dragging.value) return;
  if (Math.hypot(event.clientX - pressStart.x, event.clientY - pressStart.y) >= DRAG_THRESHOLD_PX) {
    dragging.value = true;
  }
}

function onAreaPointerUp() {
  pressing.value = false;
  dragging.value = false;
}

const thumbX = motionValue(hsva.value.s);
const thumbY = motionValue(100 - hsva.value.v);
const thumbPosition = ref({ x: thumbX.get(), y: thumbY.get() });
const unsubscribers = [
  thumbX.on("change", (x) => (thumbPosition.value.x = x)),
  thumbY.on("change", (y) => (thumbPosition.value.y = y)),
];
onBeforeUnmount(() => unsubscribers.forEach((unsubscribe) => unsubscribe()));

watch(
  () => [hsva.value.s, 100 - hsva.value.v] as const,
  ([x, y]) => {
    if (dragging.value) {
      thumbX.jump(x);
      thumbY.jump(y);
    } else {
      animate(thumbX, x, GLIDE);
      animate(thumbY, y, GLIDE);
    }
  },
);

/* ---------------------------------------------------------------- sliders */

const hue = computed({
  get: () => [hsva.value.h],
  set: ([h]: number[]) => update({ h }),
});

const opacity = computed({
  get: () => [Math.round(hsva.value.a * 100)],
  set: ([a]: number[]) => update({ a: a / 100 }),
});

const alphaTrack = computed(() => {
  const { r, g, b } = hsvaToRgba(hsva.value);
  return `linear-gradient(to right, rgba(${r}, ${g}, ${b}, 0) ${stop(0)}, rgb(${r}, ${g}, ${b}) ${stop(1)}), ${CHECKERBOARD}`;
});
</script>

<template>
  <div data-slot="color-picker" :class="colorPicker({ class: props.class })">
    <!-- Any color -->
    <template v-if="spectrum">
      <ColorAreaRoot
        :model-value="hsb"
        color-space="hsb"
        x-channel="saturation"
        y-channel="brightness"
        :disabled="disabled"
        @update:color="onArea"
      >
        <ColorAreaArea
          data-slot="color-picker-area"
          :class="colorPickerArea()"
          :style="areaBackground"
          :aria-roledescription="undefined"
          :aria-label="t('colorPicker.area')"
          @pointerdown="onAreaPointerDown"
          @pointermove="onAreaPointerMove"
          @pointerup="onAreaPointerUp"
          @pointercancel="onAreaPointerUp"
          @lostpointercapture="onAreaPointerUp"
          @keydown="keyboardFocus = true"
          @focusout="keyboardFocus = true"
        >
          <ColorAreaThumb
            data-slot="color-picker-thumb"
            :class="thumbFrame({ focusRing: keyboardFocus })"
            :style="{ left: `${thumbPosition.x}%`, top: `${thumbPosition.y}%` }"
            :aria-roledescription="undefined"
            :aria-label="t('colorPicker.area')"
            :aria-valuetext="formatPublic(hsvaToRgba(hsva), 'hex')"
            @pointerenter="hovered = true"
            @pointerleave="hovered = false"
          >
            <motion.span
              :class="thumbDot()"
              :animate="{ scale: thumbDotScale(pressing, hovered) }"
              :transition="THUMB_DOT_SPRING"
            />
          </ColorAreaThumb>
        </ColorAreaArea>
      </ColorAreaRoot>

      <UiSlider
        v-model="hue"
        :min="0"
        :max="360"
        :track-background="HUE_TRACK"
        :thumb-label="t('colorPicker.hue')"
        :disabled="disabled"
        :class="colorPickerSlider()"
      />
      <UiSlider
        v-if="alpha"
        v-model="opacity"
        :min="0"
        :max="100"
        :track-background="alphaTrack"
        :thumb-label="t('colorPicker.alpha')"
        :disabled="disabled"
        :class="colorPickerSlider()"
      />
    </template>

    <!-- One click colors -->
    <div
      v-if="presetItems.length"
      data-slot="color-picker-presets"
      role="group"
      :aria-label="t('colorPicker.presets')"
      :class="colorPickerPresets()"
    >
      <button
        v-for="(item, index) in presetItems"
        ref="presetButton"
        :key="item.value"
        type="button"
        :tabindex="index === tabStop ? 0 : -1"
        :aria-label="item.value"
        :aria-pressed="item.value === current"
        :title="item.value"
        :disabled="disabled"
        :style="{ '--preset': item.value }"
        :class="colorPickerPreset()"
        @click="pickPreset(item.color)"
        @keydown="onPresetKeydown($event, index)"
        @focus="focusedPreset = index"
        @blur="focusedPreset = null"
        @pointerenter="hoveredPreset = index"
        @pointerleave="hoveredPreset = null"
      >
        <!-- Like UiRadioGroup: the fill grows out from the center first, then the dot pops in;
             unpicking runs it backwards -->
        <motion.span
          aria-hidden="true"
          class="absolute -inset-px overflow-hidden rounded-full"
          :initial="false"
          :animate="{ scale: presetFillScale(index, item.value === current) }"
          :transition="{ type: 'spring', stiffness: 500, damping: 30, delay: item.value === current ? 0 : 0.08 }"
        >
          <span class="absolute inset-0 bg-[repeating-conic-gradient(var(--color-border)_0%_25%,var(--color-background)_0%_50%)] bg-size-[8px_8px]" />
          <span class="absolute inset-0 rounded-full shadow-[inset_0_0_0_1px_rgb(0_0_0/0.08)]" :style="{ background: item.value }" />
        </motion.span>
        <motion.span
          aria-hidden="true"
          :class="colorPickerPresetDot()"
          :initial="false"
          :animate="item.value === current ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }"
          :transition="{ type: 'spring', stiffness: 600, damping: 28, delay: item.value === current ? 0.1 : 0 }"
        />
      </button>
    </div>
  </div>
</template>
