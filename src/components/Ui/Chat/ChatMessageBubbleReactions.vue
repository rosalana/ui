<script setup lang="ts">
import { slotNodes } from "./context";
import type { ClassValue } from "tailwind-variants";
import ChatMessageBubbleReaction from "./ChatMessageBubbleReaction.vue";
import ChatMessageBubbleReactionsPill from "./ChatMessageBubbleReactionsPill.vue";

interface Props {
  /** Most kinds of reaction shown, the rest fold into a faint "+2". */
  max?: number;
  class?: ClassValue;
}

const props = withDefaults(defineProps<Props>(), {
  max: 3,
});

defineSlots<{
  /** One `UiChatMessageBubbleReaction` per person's reaction. */
  default?(): unknown;
}>();

// The reactions are read in its own render, so the pill follows every one added or taken away
const isReaction = (node: { type: unknown }) => node.type === ChatMessageBubbleReaction;
</script>

<template>
  <ChatMessageBubbleReactionsPill
    :reactions="slotNodes($slots.default?.()).filter(isReaction)"
    :max="props.max"
    :class="props.class"
  />
</template>
