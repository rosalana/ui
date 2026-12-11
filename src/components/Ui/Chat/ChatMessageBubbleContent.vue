<script setup lang="ts">
import { inject } from "vue";
import { tv, type ClassValue } from "tailwind-variants";
import { CHAT_MESSAGE_CONTEXT } from "./context";
import { chatSurface } from "./styles";

const chatMessageBubbleContent = tv({
  base: [
    "max-w-full px-3 py-1.5 break-words whitespace-pre-line",
    // Room at the bottom for the reactions cut into it
    "group-has-[[data-slot=chat-message-bubble-reactions]]/body:pb-3.5",
  ],
});

interface Props {
  class?: ClassValue;
}

const props = defineProps<Props>();

const message = inject(CHAT_MESSAGE_CONTEXT)!;
</script>

<template>
  <div
    data-slot="chat-message-bubble-content"
    :class="chatSurface({ variant: message.variant.value, joined: message.align.value, class: chatMessageBubbleContent({ class: props.class }) })"
  >
    <slot />
  </div>
</template>
