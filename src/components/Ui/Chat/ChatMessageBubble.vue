<script setup lang="ts">
import { computed, inject, onMounted, useTemplateRef } from "vue";
import { animate, AnimatePresence, motion } from "motion-v";
import { tv, type ClassValue } from "tailwind-variants";
import { CHAT_MESSAGE_CONTEXT, CHAT_CONTEXT } from "./context";
import { CHAT_POP } from "./styles";
import ChatMessageBubbleTyping from "./ChatMessageBubbleTyping.vue";

const chatMessageBubble = tv({
  base: [
    "group/bubble relative flex max-w-full flex-col",
    // The reactions hang below the bubble, the next one keeps its distance
    "has-[[data-slot=chat-message-bubble-reactions]]:mb-4",
    "transition-[margin] duration-200",
  ],
  variants: {
    align: {
      start: "origin-bottom-left items-start",
      end: "origin-bottom-right items-end",
    },
  },
});

interface Props {
  /** The sender is writing it: three dots in place of the content, which springs in once it's here. */
  typing?: boolean;
  class?: ClassValue;
}

const props = withDefaults(defineProps<Props>(), {
  typing: false,
});

const message = inject(CHAT_MESSAGE_CONTEXT)!;
const chat = inject(CHAT_CONTEXT)!;

const origin = computed(() => (message.align.value === "end" ? "origin-bottom-right" : "origin-bottom-left"));

/*
 * A new message pops in, older ones loaded above fade in. The history the chat mounted with is
 * just there.
 */
const enter = useTemplateRef<HTMLElement>("enter");

function isNewest(el: HTMLElement) {
  const messages = chat.content.value?.querySelectorAll("[data-slot=chat-message]");
  return messages?.[messages.length - 1]?.contains(el) ?? false;
}

// On a layer of its own, apart from the exit of the bubble, which plays it the other way round
onMounted(() => {
  const el = enter.value;
  if (!el || !chat.ready.value) return;
  if (isNewest(el)) {
    // Hidden before the first frame paints, the spring takes it from there frame by frame
    el.style.opacity = "0";
    animate(el, { opacity: [0, 1], scale: [0.6, 1], y: [8, 0] }, CHAT_POP);
  }
  // Played by the browser from the first frame on, it leaves nothing behind on the element
  else el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300, easing: "ease-out" });
});
</script>

<template>
  <motion.div
    layout="position"
    data-slot="chat-message-bubble"
    :class="chatMessageBubble({ align: message.align.value, class: props.class })"
    :exit="{ opacity: 0, scale: 0.6, y: 8 }"
    :transition="CHAT_POP"
  >
    <div ref="enter" :class="['flex max-w-full flex-col', origin, message.align.value === 'end' ? 'items-end' : 'items-start']">
      <AnimatePresence mode="popLayout" :initial="false">
        <ChatMessageBubbleTyping v-if="typing" key="typing" />
        <motion.div
          v-else
          key="content"
          :class="['group/body relative flex max-w-full flex-col', origin, message.align.value === 'end' ? 'items-end' : 'items-start']"
          :initial="{ opacity: 0, scale: 0.8 }"
          :animate="{ opacity: 1, scale: 1 }"
          :transition="CHAT_POP"
        >
          <slot />
        </motion.div>
      </AnimatePresence>
    </div>
  </motion.div>
</template>
