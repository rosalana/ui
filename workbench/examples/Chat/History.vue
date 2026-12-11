<script setup lang="ts">
import { computed, ref } from "vue";
import {
  UiAvatar,
  UiAvatarFallback,
  UiAvatarImage,
  UiChatMessage,
  UiChatMessageAvatar,
  UiChatMessageBubble,
  UiChatMessageBubbleContent,
  UiChat,
  UiChatBeginning,
  UiChatLoading,
} from "@rosalana/ui";

type Message = { id: number; mine: boolean; text: string };

const TOPICS = ["the onboarding flow", "the pricing page", "the API keys screen", "the usage report", "the team settings"];

const oldest = ref(41);
/** Stands in for a page of the conversation from the server, older than the ones loaded. */
function page(size = 10): Message[] {
  return Array.from({ length: size }, () => {
    const id = --oldest.value;
    return { id, mine: id % 5 < 2, text: `Update #${id}: notes on ${TOPICS[id % TOPICS.length]}.` };
  }).reverse();
}

const messages = ref<Message[]>(page());
const loading = ref(false);

/** Messages in a row from one sender make one turn. */
const turns = computed(() =>
  messages.value.reduce<{ id: number; mine: boolean; messages: Message[] }[]>((turns, message) => {
    const last = turns.at(-1);
    if (last?.mine === message.mine) last.messages.push(message);
    else turns.push({ id: message.id, mine: message.mine, messages: [message] });
    // Keyed by its newest message, older ones joining at the top keep the turn
    if (last?.mine === message.mine) last.id = message.id;
    return turns;
  }, []),
);

async function loadOlder() {
  loading.value = true;
  await new Promise((resolve) => setTimeout(resolve, 1000));
  messages.value = [...page(), ...messages.value];
  loading.value = false;
}
</script>

<template>
  <UiChat class="h-80 w-full max-w-md" :loading="loading" :oldest-loaded="oldest <= 1" @top="loadOlder">
    <UiChatBeginning>
      <UiAvatar class="size-12">
        <UiAvatarImage src="https://i.pravatar.cc/80?img=5" alt="Eva Černá" />
        <UiAvatarFallback name="Eva Černá" />
      </UiAvatar>
      <p class="text-sm font-medium">Eva Černá</p>
      <p class="text-xs text-theme">The beginning of your conversation</p>
    </UiChatBeginning>
    <UiChatLoading />
    <UiChatMessage
      v-for="turn in turns"
      :key="turn.id"
      :align="turn.mine ? 'end' : 'start'"
      :variant="turn.mine ? 'default' : 'secondary'"
    >
      <UiChatMessageAvatar v-if="!turn.mine" src="https://i.pravatar.cc/80?img=5" name="Eva Černá" />
      <UiChatMessageBubble v-for="message in turn.messages" :key="message.id">
        <UiChatMessageBubbleContent>{{ message.text }}</UiChatMessageBubbleContent>
      </UiChatMessageBubble>
    </UiChatMessage>
  </UiChat>
</template>
