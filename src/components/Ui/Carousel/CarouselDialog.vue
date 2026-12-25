<script setup lang="ts">
import type { DialogRootEmits, DialogRootProps } from "reka-ui";
import {
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogOverlay,
  DialogPortal,
  DialogRoot,
  DialogTitle,
  DialogTrigger,
  useForwardPropsEmits,
} from "reka-ui";
import { computed, provide } from "vue";
import { reactivePick } from "@vueuse/core";
import { AnimatePresence, motion } from "motion-v";
import { tv, type ClassValue, type VariantProps } from "tailwind-variants";
import { useLocale } from "../../../composables/useLocale";
import { CAROUSEL_FIT } from "./context";
import UiButton from "../Button/Button.vue";
import UiIcon from "../Icon/Icon.vue";

const SPRING = { type: "spring", stiffness: 400, damping: 30 } as const;

const carouselDialog = tv({
  slots: {
    // The same as under the other dialogs
    overlay: "fixed inset-0 z-50 bg-white/20 dark:bg-black/20",
    screen: "fixed inset-0 z-50 grid place-items-center overflow-y-auto p-4 outline-none sm:p-8",
    // The slides are most often limited by the height of the screen. With one ratio for all of
    // them the whole carousel narrows down to it, together with the thumbnails.
    content:
      "w-full min-w-0 max-w-[min(var(--carousel-width),calc(var(--carousel-height)*var(--carousel-ratio,100)))]",
    close: "fixed top-4 right-4 z-10 rounded-full",
  },
  variants: {
    size: {
      sm: { content: "[--carousel-width:36rem] [--carousel-height:45dvh]" },
      default: { content: "[--carousel-width:64rem] [--carousel-height:60dvh]" },
      lg: { content: "[--carousel-width:80rem] [--carousel-height:70dvh]" },
      // All of the screen, but for the padding and a row of thumbnails
      full: { content: "[--carousel-width:100vw] [--carousel-height:calc(100dvh-9.5rem)]" },
    },
  },
  defaultVariants: { size: "default" },
});

type CarouselDialogVariants = VariantProps<typeof carouselDialog>;

interface Props extends DialogRootProps {
  /** Name of the gallery for screen readers. */
  title: string;
  /** More about it, also only for screen readers. */
  description?: string;
  /** How much of the screen the carousel takes. */
  size?: CarouselDialogVariants["size"];
  /**
   * One shape for all the pictures, as width to height like `3 / 2`. Without it every UiImage in
   * a slide keeps its own shape and is seen whole. Either way it fits the size of the dialog.
   */
  ratio?: number;
  /** Classes of the box around the carousel, for example a `max-w-*` of your own. */
  class?: ClassValue;
}

const props = withDefaults(defineProps<Props>(), {
  open: undefined,
  modal: true,
});
const emit = defineEmits<DialogRootEmits>();

const slots = defineSlots<{
  /** The UiCarousel. It's created on every opening, so it starts on the slide of its v-model. */
  default?: () => unknown;
  /** A single element that opens the dialog. Leave out to open it with v-model:open. */
  trigger?: () => unknown;
}>();

const forwarded = useForwardPropsEmits(reactivePick(props, "open", "defaultOpen", "modal"), emit);

const styles = computed(() => carouselDialog({ size: props.size }));

provide(CAROUSEL_FIT, computed(() => ({ ratio: props.ratio })));

const { t } = useLocale();

// The dialog covers the whole screen, so a click next to the carousel lands in it, and one next to
// a smaller picture in its slide. Only a whole click counts, not a drag that was let go there.
const EMPTY = ["content", "viewport", "track", "item"].map((part) => `[data-slot=carousel-${part}]`).join();
const CLICK_DISTANCE = 4;

const isOutside = (event: Event) =>
  event.target === event.currentTarget || (event.target as Element).matches(EMPTY);

let pressed: { x: number; y: number } | undefined;
function onPointerdown(event: PointerEvent) {
  pressed = isOutside(event) ? { x: event.clientX, y: event.clientY } : undefined;
}
function onClick(event: MouseEvent, close: () => void) {
  if (!pressed || !isOutside(event)) return;
  if (Math.hypot(event.clientX - pressed.x, event.clientY - pressed.y) <= CLICK_DISTANCE) close();
}
</script>

<template>
  <DialogRoot v-slot="{ open: isOpen, close }" v-bind="forwarded">
    <DialogTrigger v-if="slots.trigger" as-child>
      <slot name="trigger" />
    </DialogTrigger>
    <DialogPortal>
      <AnimatePresence>
        <DialogOverlay v-if="isOpen" force-mount as-child :class="styles.overlay()">
          <motion.div
            :initial="{ opacity: 0 }"
            :animate="{ opacity: 1 }"
            :exit="{ opacity: 0 }"
            :transition="{ duration: 0.15 }"
          >
            <!-- Grid overlay -->
            <div
              class="pointer-events-none absolute inset-0 bg-size-[72px_72px] opacity-[0.3]"
              style="
                background-image:
                  linear-gradient(var(--color-border) 1px, transparent 1px),
                  linear-gradient(
                    to right,
                    var(--color-border) 1px,
                    transparent 1px
                  );
              "
            />

            <!-- Gradient accent -->
            <div
              class="pointer-events-none absolute inset-0 bg-linear-to-br from-primary/15 via-transparent to-secondary/15"
            />
          </motion.div>
        </DialogOverlay>
      </AnimatePresence>

      <AnimatePresence>
        <DialogContent
          v-if="isOpen"
          data-slot="carousel-dialog"
          force-mount
          as-child
          :class="styles.screen()"
          v-bind="description ? {} : { 'aria-describedby': undefined }"
          @pointerdown="onPointerdown"
          @click="onClick($event, close)"
        >
          <motion.div
            :initial="{ opacity: 0 }"
            :animate="{ opacity: 1 }"
            :exit="{ opacity: 0 }"
            :transition="{ duration: 0.2 }"
          >
            <DialogTitle class="sr-only">{{ title }}</DialogTitle>
            <DialogDescription v-if="description" class="sr-only">
              {{ description }}
            </DialogDescription>

            <motion.div
              :initial="{ scale: 0.92 }"
              :animate="{ scale: 1 }"
              :exit="{ scale: 0.92 }"
              :transition="SPRING"
              :class="styles.content({ class: props.class })"
              :style="ratio ? { '--carousel-ratio': String(ratio) } : undefined"
            >
              <slot />
            </motion.div>

            <!-- After the slides, so they get the focus and the arrow keys work right away -->
            <DialogClose as-child>
              <UiButton
                variant="outline"
                size="icon"
                :aria-label="t('close')"
                :class="styles.close()"
              >
                <UiIcon name="lucide:x" />
              </UiButton>
            </DialogClose>
          </motion.div>
        </DialogContent>
      </AnimatePresence>
    </DialogPortal>
  </DialogRoot>
</template>
