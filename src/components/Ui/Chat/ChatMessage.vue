<script setup lang="ts">
import { computed, provide } from "vue";
import { motion } from "motion-v";
import { tv, type ClassValue } from "tailwind-variants";
import ChatMessageAvatar from "./ChatMessageAvatar.vue";
import ChatMessagePresence from "./ChatMessagePresence.vue";
import { CHAT_MESSAGE_CONTEXT, type ChatMessageAlign, type ChatMessageVariant, slotNodes } from "./context";
import { CHAT_POP } from "./styles";

/*
 * One message is one sender's turn: the avatar once, next to the last bubble, and the bubbles
 * stacked beside it, joining up their corners with nothing but CSS.
 */

const message = tv({
  base: [
    "relative flex w-full items-end gap-2",
    // The avatar sits by the last bubble, not by the reactions hanging below it
    "[&>[data-slot=chat-message-avatar]]:transition-[margin] [&>[data-slot=chat-message-avatar]]:duration-200",
    "[&:has([data-slot=chat-message-bubble]:last-child_[data-slot=chat-message-bubble-reactions])>[data-slot=chat-message-avatar]]:mb-4",
  ],
  variants: {
    align: {
      start: "origin-bottom-left [&>[data-slot=chat-message-avatar]]:order-first",
      end: "origin-bottom-right justify-end",
    },
  },
});

const chatMessageStack = tv({
  base: "relative flex min-w-0 max-w-[80%] flex-col gap-1",
  variants: {
    align: {
      start: "items-start",
      end: "items-end",
    },
  },
});

interface Props {
  /** The side of the conversation the message sits on. */
  align?: ChatMessageAlign;
  /** The look of every bubble in the message. */
  variant?: ChatMessageVariant;
  class?: ClassValue;
}

const props = withDefaults(defineProps<Props>(), {
  align: "start",
  variant: "default",
});

defineSlots<{
  /** The bubbles of the turn, and its avatar. */
  default?(): unknown;
}>();

const align = computed(() => props.align);

provide(CHAT_MESSAGE_CONTEXT, {
  align,
  variant: computed(() => props.variant),
});
</script>

<template>
  <!-- Its bubbles and avatar slide to their place, not the message: it grows upward as older
       bubbles join its top, which would move it while they stay -->
  <motion.div
    data-slot="chat-message"
    :data-align="align"
    :class="message({ align, class: props.class })"
    :exit="{ opacity: 0, scale: 0.8 }"
    :transition="CHAT_POP"
  >
    <div data-slot="chat-message-stack" :class="chatMessageStack({ align })">
      <!-- A bubble taken away, like the dots of someone who stopped typing, animates out -->
      <ChatMessagePresence :nodes="slotNodes($slots.default?.()).filter((node) => node.type !== ChatMessageAvatar)" prefix="part" />
    </div>
    <!-- The avatar goes to a side of its own, so the bubbles are each other's siblings. It comes
         after them, so they measure where they are before it arrives; CSS puts it on its side -->
    <ChatMessagePresence :nodes="slotNodes($slots.default?.()).filter((node) => node.type === ChatMessageAvatar)" prefix="avatar" />
  </motion.div>
</template>
