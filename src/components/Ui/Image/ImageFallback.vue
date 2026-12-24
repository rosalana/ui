<script setup lang="ts">
import { tv, type ClassValue } from "tailwind-variants";
import UiIcon from "../Icon/Icon.vue";

const imageFallback = tv({
  slots: {
    root: "flex max-w-full flex-col items-center gap-2 p-1 text-center text-sm",
    // By the size of the image, so the icon fits a small thumbnail and a large cover alike
    icon: "size-[clamp(0.75rem,35cqmin,2.5rem)] shrink-0 opacity-70",
  },
});
const styles = imageFallback();

interface Props {
  /** An Iconify icon. */
  icon?: string;
  class?: ClassValue;
}

const props = withDefaults(defineProps<Props>(), {
  icon: "lucide:image-off",
});
</script>

<template>
  <span data-slot="image-fallback" :class="styles.root({ class: props.class })">
    <UiIcon :name="icon" :class="styles.icon()" aria-hidden="true" />
    <!-- A text under the icon -->
    <slot />
  </span>
</template>
