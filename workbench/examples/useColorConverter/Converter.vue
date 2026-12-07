<script setup lang="ts">
import { computed, ref } from "vue";
import { UiButton, UiIcon, UiInput, useColorConverter, type PublicColorFormat } from "@rosalana/ui";

const { parseColor, formatPublic, rgbaToHsva, hsvaToRgba, rgbaToHex } = useColorConverter();

const input = ref("#3b82f6");

// parseColor reads any supported format and returns null for anything it can't read.
const color = computed(() => parseColor(input.value));

const formats: PublicColorFormat[] = ["hex", "rgb", "hsl", "oklch"];

const conversions = computed(() => {
  const rgba = color.value;
  if (!rgba) return [];

  // HSV has no CSS syntax, so it is written out from its channels (h 0-360, s and v 0-100).
  const { h, s, v } = rgbaToHsva(rgba);

  return [
    ...formats.map((format) => ({ format, value: formatPublic(rgba, format) })),
    { format: "hsv", value: `hsv(${Math.round(h)} ${Math.round(s)}% ${Math.round(v)}%)` },
  ];
});

// A random hue with a fixed saturation and brightness always gives a vivid color,
// written in a random format to show that parseColor reads them all.
function shuffle() {
  const random = hsvaToRgba({ h: Math.random() * 360, s: 70, v: 90, a: 1 });
  const format = formats[Math.floor(Math.random() * formats.length)];
  input.value = formatPublic(random, format);
}
</script>

<template>
  <div class="flex w-full max-w-sm flex-col gap-4">
    <div class="flex items-center gap-3">
      <div
        class="size-10 shrink-0 rounded-xl border"
        :style="{ backgroundColor: color ? rgbaToHex(color) : 'transparent' }"
        role="img"
        :aria-label="color ? `Color ${rgbaToHex(color)}` : 'No color'"
      />
      <UiInput
        v-model="input"
        aria-label="Color"
        :variant="color ? 'default' : 'destructive'"
        placeholder="#3b82f6, rgb(…), hsl(…) or oklch(…)"
      />
      <UiButton size="icon" variant="outline" aria-label="Random color" @click="shuffle">
        <UiIcon name="mdi:shuffle-variant" />
      </UiButton>
    </div>

    <ul v-if="color" class="divide-y divide-border rounded-xl border">
      <li v-for="item in conversions" :key="item.format" class="flex items-center justify-between gap-4 px-4 py-2">
        <span class="text-xs uppercase text-theme">{{ item.format }}</span>
        <code class="text-sm">{{ item.value }}</code>
      </li>
    </ul>
    <p v-else class="text-xs text-destructive">This is not a color we can read.</p>
  </div>
</template>
