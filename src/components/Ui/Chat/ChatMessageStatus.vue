<script setup lang="ts">
import { computed, inject, ref, useTemplateRef, watch } from "vue";
import { AnimatePresence, motion } from "motion-v";
import { tv, type ClassValue } from "tailwind-variants";
import { useLocale } from "../../../composables/useLocale";
import { CHAT_CONTEXT, CHAT_MESSAGE_CONTEXT, type ChatMessageState } from "./context";

// Hidden, it steps out of the message at once and fades out where it was, so what comes in its
// place, like someone typing, takes the room right away
const chatMessageStatusFrame = tv({
  variants: {
    visible: {
      true: "",
      false: "pointer-events-none absolute top-full mt-1",
    },
    align: {
      start: "start-0",
      end: "end-0",
    },
  },
});

const chatMessageStatus = tv({
  base: "flex items-baseline gap-1 text-xs leading-4 font-semibold text-nowrap",
  variants: {
    status: {
      delivered: "text-theme",
      read: "text-theme",
      failed: "text-destructive",
    },
  },
});

interface Props {
  /** Where the message is on its way to the others. On its way, `sending` and `sent`, it shows nothing. */
  status: ChatMessageState;
  class?: ClassValue;
}

const props = defineProps<Props>();

defineSlots<{
  /** Next to the status, in a normal weight, like when it was read. */
  default?(): unknown;
}>();

const { t } = useLocale();
const chat = inject(CHAT_CONTEXT)!;
const message = inject(CHAT_MESSAGE_CONTEXT)!;

/*
 * Written under every message that has one, it shows only under the newest message of the chat:
 * once someone else types or answers, it's gone.
 */
const shown = computed(() => (props.status === "sending" || props.status === "sent" ? undefined : props.status));
const visible = computed(() => !!shown.value && message.last.value);

// The history the chat mounted with shows its status as it is, a new message's comes in
const animated = ref(chat.ready.value);
watch(visible, () => setTimeout(() => (animated.value = true)), { once: true });
// One object for every render, a new one would set the element back to where it starts
const initial = computed(() => (animated.value ? { opacity: 0, y: -4 } : false));

// Kept while it fades out, after the message went on its way again or something came after it
const label = computed<Exclude<ChatMessageState, "sending" | "sent">>(
  (previous) => shown.value ?? previous ?? "delivered",
);

// A new status, like read after delivered, comes in where the old one was
const text = useTemplateRef<HTMLElement>("text");
watch(shown, (now, before) => {
  // Played by the browser from the first frame on, it leaves nothing behind on the element
  if (now && before && text.value && visible.value) {
    text.value.animate(
      [
        { opacity: 0, transform: "translateY(-4px)" },
        { opacity: 1, transform: "none" },
      ],
      { duration: 250, easing: "ease-out" },
    );
  }
});
</script>

<template>
  <!-- Put it after the bubbles. Hidden, it takes no room in the message -->
  <!-- Moves with the bubbles, also while it fades out -->
  <motion.div
    layout="position"
    data-slot="chat-message-status"
    :data-visible="visible || undefined"
    :class="chatMessageStatusFrame({ visible, align: message.align.value })"
  >
    <AnimatePresence>
      <motion.p
        v-if="visible"
        role="status"
        :data-status="label"
        :class="chatMessageStatus({ status: label, class: props.class })"
        :initial="initial"
        :animate="{ opacity: 1, y: 0 }"
        :exit="{ opacity: 0, transition: { duration: 0.15 } }"
        :transition="{ duration: 0.25, ease: 'easeOut' }"
      >
        <span ref="text" class="flex items-baseline gap-1">
          {{ t(`chat.status.${label}`) }}
          <span class="font-normal empty:hidden"><slot /></span>
        </span>
      </motion.p>
    </AnimatePresence>
  </motion.div>
</template>
