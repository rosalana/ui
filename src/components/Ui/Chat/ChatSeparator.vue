<script setup lang="ts">
import { computed, inject } from "vue";
import { AnimatePresence, motion } from "motion-v";
import { tv, type ClassValue } from "tailwind-variants";
import { useDate, type DateLike } from "../../../composables/useDate";
import UiSeparator from "../Separator/Separator.vue";
import { CHAT_CONTEXT } from "./context";

const chatSeparator = tv({
  // The text sits on the background behind the chat, like the cutout of the reactions
  base: "py-2 [&_span]:bg-(--chat-cutout,var(--color-background))",
});

interface Props {
  /** When the message before it was sent. Without one there's nothing to separate. */
  from?: DateLike;
  /** When the message after it was sent, shown as the text. */
  to: DateLike;
  /** The hours between the two messages that it takes to show. */
  interval?: number;
  /** The text in place of the time of `to`. */
  text?: string;
  class?: ClassValue;
}

const props = withDefaults(defineProps<Props>(), {
  interval: 1,
});

const date = useDate();
const chat = inject(CHAT_CONTEXT)!;

const visible = computed(
  () => props.from != null && new Date(props.to).getTime() - new Date(props.from).getTime() >= props.interval * 3_600_000,
);

const text = computed(() => props.text ?? date.format(props.to, { dateStyle: "medium", timeStyle: "short" }));
</script>

<template>
  <div data-slot="chat-separator-frame" class="empty:hidden">
    <!-- Put it before a message. Without a long enough pause it takes no room in the chat, not even its gap -->
    <AnimatePresence>
      <motion.div
        v-if="visible"
        data-slot="chat-separator"
        :class="chatSeparator({ class: props.class })"
        :initial="chat.ready.value ? { opacity: 0 } : false"
        :animate="{ opacity: 1 }"
        :exit="{ opacity: 0 }"
        :transition="{ duration: 0.3, ease: 'easeOut' }"
      >
        <UiSeparator :text="text" />
      </motion.div>
    </AnimatePresence>
  </div>
</template>
