<script setup lang="ts">
import { CarouselPrevious, injectCarouselRootContext } from "reka-ui";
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
  <CarouselPrevious as-child>
    <UiButton
      :variant="variant"
      :size="size"
      :class="
        carouselButton({ place: 'previous', orientation: root.orientation.value, class: props.class })
      "
    >
      <slot>
        <UiIcon v-if="root.orientation.value === 'vertical'" name="lucide:chevron-up" />
        <UiIcon v-else name="lucide:chevron-left" class="rtl:rotate-180" />
      </slot>
    </UiButton>
  </CarouselPrevious>
</template>
