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
  UiChatSeparator,
} from "@rosalana/ui";

type Message = { id: number; mine: boolean; text: string; at: string };

const TOPICS = ["the onboarding flow", "the pricing page", "the API keys screen", "the usage report", "the team settings"];

const oldest = ref(41);
/** Stands in for a page of the conversation from the server, older than the ones loaded. */
function page(size = 10): Message[] {
  return Array.from({ length: size }, () => {
    const id = --oldest.value;
    // A few minutes apart, with a longer pause every eight messages
    const at = new Date(Date.UTC(2026, 11, 7, 8) + id * 7 * 60_000 + Math.floor(id / 8) * 5 * 3_600_000).toISOString();
    return { id, mine: id % 5 < 2, text: `Update #${id}: notes on ${TOPICS[id % TOPICS.length]}.`, at };
  }).reverse();
}

const messages = ref<Message[]>(page());
const loading = ref(false);

const PAUSE = 2 * 3_600_000;

/** Messages in a row from one sender make one turn, until a pause of two hours splits it. */
const turns = computed(() =>
  messages.value.reduce<{ id: number; mine: boolean; messages: Message[] }[]>((turns, message) => {
    const last = turns.at(-1);
    const previous = last?.messages.at(-1);
    const joins = last?.mine === message.mine && Date.parse(message.at) - Date.parse(previous!.at) < PAUSE;
    if (joins) {
      last!.messages.push(message);
      // Keyed by its newest message, older ones joining at the top keep the turn
      last!.id = message.id;
    } else turns.push({ id: message.id, mine: message.mine, messages: [message] });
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
    <template v-for="(turn, index) in turns" :key="turn.id">
      <!-- Shows only after a pause of two hours or more -->
      <UiChatSeparator :from="turns[index - 1]?.messages.at(-1)?.at" :to="turn.messages[0].at" :interval="2" />
      <UiChatMessage :align="turn.mine ? 'end' : 'start'" :variant="turn.mine ? 'default' : 'secondary'">
        <UiChatMessageAvatar v-if="!turn.mine" src="https://i.pravatar.cc/80?img=5" name="Eva Černá" />
        <UiChatMessageBubble v-for="message in turn.messages" :key="message.id">
          <UiChatMessageBubbleContent>{{ message.text }}</UiChatMessageBubbleContent>
        </UiChatMessageBubble>
      </UiChatMessage>
    </template>
  </UiChat>
</template>
