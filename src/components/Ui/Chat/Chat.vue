<script setup lang="ts">
import { computed, provide, ref, shallowReactive, useTemplateRef } from "vue";
import { motion } from "motion-v";
import { tv, type ClassValue } from "tailwind-variants";
import { useInfiniteScroll, useMounted, useResizeObserver } from "@vueuse/core";
import { useColorBehind } from "../../../composables/useColorBehind";
import { CHAT_CONTEXT, offsetIn, slotNodes } from "./context";
import ChatMessagePresence from "./ChatMessagePresence.vue";

// The root of a chat: its scrolling and how it follows the conversation. The window around it, the
// header, the frame and the field to write in, is the app's.
//
// It scrolls from the bottom up (column-reverse around one box of messages): the browser keeps the
// newest message in view as messages come and go there, and keeps the view where it is as older
// ones arrive above.
const chatStyles = tv({
  base: "relative flex flex-col-reverse [overflow-anchor:none]",
  variants: {
    // Scrolls only when the messages don't fit. Messages moving to their place may stick out for a
    // moment, which would flash a scrollbar. Scrolled to its end, the page stays; with nothing to
    // scroll, the page scrolls as if the chat wasn't there.
    scrollable: {
      true: "overflow-y-auto overscroll-contain",
      false: "overflow-y-hidden",
    },
  },
});

const chatContent = tv({
  base: "relative flex flex-col gap-4 p-4",
});

interface Props {
  /** Older messages are on their way: `UiChatLoading` shows and `top` waits. */
  loading?: boolean;
  /** How close to the top, in pixels, asks for older messages. Read once, when the chat mounts. */
  threshold?: number;
  /** The first message of the conversation is loaded, there's nothing older; `top` stops asking. */
  oldestLoaded?: boolean;
  class?: ClassValue;
}

const props = withDefaults(defineProps<Props>(), {
  loading: false,
  threshold: 120,
  oldestLoaded: false,
});

defineSlots<{
  /** The messages, with `UiChatBeginning` and `UiChatLoading` first, `UiChatSeparator` between them and `UiChatStatus` last. */
  default?(): unknown;
}>();

const emit = defineEmits<{
  /**
   * Close to the top, time to load older messages. Asked again while it's still close, or the
   * messages don't fill the chat, until `oldestLoaded`; `loading` holds it off meanwhile.
   */
  top: [];
}>();

const viewportRef = useTemplateRef<{ $el: HTMLElement }>("viewport");
const viewport = computed(() => viewportRef.value?.$el ?? null);
const content = useTemplateRef<HTMLElement>("content");
// Bubbles that mount from now on are new, the ones the chat mounted with are history
const ready = useMounted();

// Which message is the newest, for what follows it, like the status
const messages = shallowReactive(new Set<HTMLElement>());
const lastMessage = computed(() =>
  [...messages].reduce<HTMLElement | undefined>(
    (last, message) =>
      !last || last.compareDocumentPosition(message) & Node.DOCUMENT_POSITION_FOLLOWING ? message : last,
    undefined,
  ),
);

provide(CHAT_CONTEXT, {
  loading: computed(() => props.loading),
  oldestLoaded: computed(() => props.oldestLoaded),
  ready,
  content,
  messages,
  lastMessage,
});

const scrollable = ref(false);

/*
 * Read further up, the view stays where it is when something comes or goes at the bottom. The
 * browser keeps the distance from the bottom; what changed below the first bubble, and not above
 * it (older messages, also those joining the first turn), is given back to the scroll.
 */
let height = 0;
let first: HTMLElement | null = null;
let firstTop = 0;

useResizeObserver([content, viewport], () => {
  const el = viewport.value;
  const box = content.value;
  if (!el || !box) return;
  scrollable.value = box.offsetHeight > el.clientHeight + 1;

  const above = first?.isConnected ? offsetIn(first, box) - firstTop : 0;
  const below = box.offsetHeight - height - above;
  if (height && el.scrollTop < -1 && below) el.scrollTop -= below;

  height = box.offsetHeight;
  first = box.querySelector<HTMLElement>("[data-slot=chat-message-bubble]");
  firstTop = first ? offsetIn(first, box) : 0;
});

useInfiniteScroll(viewport, () => emit("top"), {
  direction: "top",
  // In a column-reverse the top is the far end of the scroll, which is measured as its bottom
  offset: { bottom: props.threshold },
  canLoadMore: () => !props.loading && !props.oldestLoaded,
});

/** Scrolls to the newest message, at the bottom, where the scroll starts. */
function scrollToBottom(smooth = true) {
  viewport.value?.scrollTo({ top: 0, behavior: smooth ? "smooth" : "auto" });
}

// Reactions are cut into their bubble with a ring of the background behind the chat
const { color: cutout } = useColorBehind(viewport);

defineExpose({
  /** Scrolls to the newest message. */
  scrollToBottom,
});
</script>

<template>
  <motion.div
    ref="viewport"
    layout-scroll
    data-slot="chat"
    role="log"
    :class="chatStyles({ scrollable, class: props.class })"
    :style="cutout ? { '--chat-cutout': cutout } : undefined"
  >
    <div ref="content" data-slot="chat-content" :class="chatContent()">
      <!-- A message taken away, like a typing turn that ended without a word, animates out -->
      <ChatMessagePresence group :nodes="slotNodes($slots.default?.())" prefix="part" />
    </div>
  </motion.div>
</template>
