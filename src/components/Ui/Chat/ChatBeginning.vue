<script setup lang="ts">
import { inject } from "vue";
import { tv, type ClassValue } from "tailwind-variants";
import { CHAT_CONTEXT } from "./context";

const chatBeginning = tv({
  base: "flex flex-col items-center gap-2 py-4 text-center empty:hidden",
});

interface Props {
  class?: ClassValue;
}

const props = defineProps<Props>();

const chat = inject(CHAT_CONTEXT)!;
</script>

<template>
  <div data-slot="chat-beginning" :class="chatBeginning({ class: props.class })">
    <!-- Put it first in the chat: the start of the conversation, once there's nothing older to load.
         Empty, it takes no room in the chat, not even its gap -->
    <slot v-if="chat.oldestLoaded.value" />
  </div>
</template>
