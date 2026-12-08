<script setup lang="ts">
import { useLocale } from "../../../composables/useLocale";
import type { DialogContentEmits, DialogContentProps } from "reka-ui";
import {
  DialogClose,
  DialogContent,
  DialogPortal,
  DialogOverlay,
  injectDialogRootContext,
  useForwardPropsEmits,
} from "reka-ui";
import { reactiveOmit } from "@vueuse/core";
import { tv, type VariantProps, type ClassValue } from "tailwind-variants";
import { computed } from "vue";
import { AnimatePresence, motion } from "motion-v";
import UiIcon from "../Icon/Icon.vue";
import Button from "../Button/Button.vue";

const sheetOverlay = tv({
  base: "fixed inset-0 z-50 bg-white/20 dark:bg-black/20",
});

const sheetContent = tv({
  base: [
    "fixed z-50 flex flex-col gap-4 overflow-y-auto p-6",
    "rounded-2xl border bg-background text-foreground",
    "shadow-xl shadow-theme/15",
    "outline-none",
  ],
  variants: {
    side: {
      top: "inset-x-2 top-2 max-h-[calc(100dvh-1rem)]",
      bottom: "inset-x-2 bottom-2 max-h-[calc(100dvh-1rem)]",
      left: "inset-y-2 left-2 w-[calc(100%-1rem)] max-w-sm",
      right: "inset-y-2 right-2 w-[calc(100%-1rem)] max-w-sm",
    },
  },
  defaultVariants: {
    side: "right",
  },
});

type SheetVariants = VariantProps<typeof sheetContent>;

interface Props extends DialogContentProps {
  side?: SheetVariants["side"];
  class?: ClassValue;
  hideCloseButton?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  side: "right",
  hideCloseButton: false,
});
const emit = defineEmits<DialogContentEmits>();

const delegated = reactiveOmit(
  props,
  "class",
  "side",
  "hideCloseButton",
  "asChild",
  "forceMount",
);
const forwarded = useForwardPropsEmits(delegated, emit);

const { open } = injectDialogRootContext();

// Slides a little past its own size so the gap to the edge and the shadow leave too.
const hidden = computed(() => {
  if (props.side === "left") return { x: "-110%" };
  if (props.side === "top") return { y: "-110%" };
  if (props.side === "bottom") return { y: "110%" };
  return { x: "110%" };
});

const { t } = useLocale();
</script>

<template>
  <DialogPortal>
    <AnimatePresence>
      <DialogOverlay v-if="open" force-mount as-child>
        <motion.div
          :class="sheetOverlay()"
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
        v-if="open"
        data-slot="sheet-content"
        :data-side="props.side"
        force-mount
        as-child
        v-bind="forwarded"
      >
        <motion.div
          :class="sheetContent({ side: props.side, class: props.class })"
          :initial="hidden"
          :animate="{ x: 0, y: 0 }"
          :exit="hidden"
          :transition="{ type: 'spring', stiffness: 400, damping: 38 }"
        >
          <slot />

          <DialogClose
            v-if="!hideCloseButton"
            as-child
            class="absolute right-4 top-4"
          >
            <Button variant="ghost" size="icon-sm">
              <UiIcon name="lucide:x" class="size-4" />
              <span class="sr-only">{{ t('close') }}</span>
            </Button>
          </DialogClose>
        </motion.div>
      </DialogContent>
    </AnimatePresence>
  </DialogPortal>
</template>
