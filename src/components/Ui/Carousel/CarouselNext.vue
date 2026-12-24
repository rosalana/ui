<script setup lang="ts">
import { CarouselNext, injectCarouselRootContext } from "reka-ui";
import type { ClassValue } from "tailwind-variants";
import { carouselButton } from "./styles";
import UiButton from "../Button/Button.vue";
import UiIcon from "../Icon/Icon.vue";

interface Props {
  /** The look of the UiButton. */
  variant?: "default" | "secondary" | "outline" | "ghost";
  size?: "icon" | "icon-sm";
  class?: ClassValue;
}

const props = withDefaults(defineProps<Props>(), {
  variant: "outline",
  size: "icon-sm",
});

const root = injectCarouselRootContext();
</script>

<template>
  <CarouselNext as-child>
    <UiButton
      :variant="variant"
      :size="size"
      :class="
        carouselButton({ place: 'next', orientation: root.orientation.value, class: props.class })
      "
    >
      <slot>
        <UiIcon v-if="root.orientation.value === 'vertical'" name="lucide:chevron-down" />
        <UiIcon v-else name="lucide:chevron-right" class="rtl:rotate-180" />
      </slot>
    </UiButton>
  </CarouselNext>
</template>
