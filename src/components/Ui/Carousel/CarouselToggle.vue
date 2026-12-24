<script setup lang="ts">
import { CarouselAutoplayToggle, injectCarouselRootContext } from "reka-ui";
import type { ClassValue } from "tailwind-variants";
import { AnimatePresence, motion } from "motion-v";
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

defineSlots<{ default?: (props: { playing: boolean }) => unknown }>();

const root = injectCarouselRootContext();
</script>

<template>
  <CarouselAutoplayToggle v-slot="{ playing }" as-child>
    <UiButton
      :variant="variant"
      :size="size"
      :class="
        carouselButton({ place: 'toggle', orientation: root.orientation.value, class: props.class })
      "
    >
      <slot :playing="playing">
        <span class="relative grid size-4 place-items-center">
          <AnimatePresence :initial="false">
            <motion.span
              :key="playing ? 'pause' : 'play'"
              :initial="{ opacity: 0, scale: 0.5 }"
              :animate="{ opacity: 1, scale: 1 }"
              :exit="{ opacity: 0, scale: 0.5 }"
              :transition="{ type: 'spring', stiffness: 400, damping: 25 }"
              class="absolute inset-0 inline-flex"
            >
              <UiIcon :name="playing ? 'lucide:pause' : 'lucide:play'" />
            </motion.span>
          </AnimatePresence>
        </span>
      </slot>
    </UiButton>
  </CarouselAutoplayToggle>
</template>
