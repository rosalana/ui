<script setup lang="ts">
import { computed, ref, watch } from "vue";
import {
  UiButton,
  UiChat,
  UiChatStatus,
  UiChatMessage,
  UiChatMessageAvatar,
  UiChatMessageBubble,
  UiChatMessageBubbleContent,
  UiCheckbox,
  UiInput,
  UiLabel,
  useDate,
  type ChatMessageState,
} from "@rosalana/ui";

type Message = {
  id: number;
  mine: boolean;
  text: string;
  typing?: boolean;
  status?: ChatMessageState;
  readAt?: string;
};

let id = 0;
const messages = ref<Message[]>([{ id: ++id, mine: false, text: "Did the invoice for December go out?" }]);
const draft = ref("");
const date = useDate();
const typing = ref(false);

/** Messages in a row from one sender make one turn. Someone typing stays under the newest message. */
const turns = computed(() =>
  [...messages.value.filter((message) => !message.typing), ...messages.value.filter((message) => message.typing)].reduce<
    { id: number; mine: boolean; messages: Message[] }[]
  >((turns, message) => {
    const last = turns.at(-1);
    if (last?.mine === message.mine) last.messages.push(message);
    else turns.push({ id: message.id, mine: message.mine, messages: [message] });
    return turns;
  }, []),
);

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/** My newest message, and when it was read in the app's time zone. */
const mine = computed(() => messages.value.filter((message) => message.mine).at(-1));
const readAt = computed(() => (mine.value?.readAt ? date.format(mine.value.readAt, { timeStyle: "short" }) : ""));

/** Stands in for the server telling where the message is. */
function update(messageId: number, changes: Partial<Message>) {
  messages.value = messages.value.map((message) => (message.id === messageId ? { ...message, ...changes } : message));
}

// Petr starts typing, his message is there as dots until it arrives; he stops without a word, it goes
watch(typing, (on) => {
  if (on && !messages.value.some((message) => message.typing)) {
    messages.value.push({ id: ++id, mine: false, text: "", typing: true });
  }
  if (!on) messages.value = messages.value.filter((message) => !message.typing);
});

/** Petr's message arrives in place of his dots, as the newest one. */
function receive(text: string) {
  const dots = messages.value.find((message) => message.typing);
  if (!dots) return;
  messages.value = [...messages.value.filter((message) => message !== dots), { ...dots, text, typing: false }];
  typing.value = false;
}

// Stands in for Petr reading and answering
async function send() {
  const text = draft.value.trim();
  if (!text) return;
  draft.value = "";
  const message = { id: ++id, mine: true, text, status: "sending" as ChatMessageState };
  messages.value.push(message);
  await wait(400);
  update(message.id, { status: "delivered" });
  await wait(800);
  update(message.id, { status: "read", readAt: new Date().toISOString() });

  if (!typing.value) {
    await wait(1200);
    typing.value = true;
  }
  await wait(1800);
  receive("Yes, it went out this morning. I'll forward you the copy.");
}
</script>

<template>
  <div class="flex w-full max-w-md flex-col gap-3">
    <div class="flex items-center justify-end gap-2">
      <UiCheckbox id="petr-typing" v-model="typing" />
      <UiLabel for="petr-typing">Petr is typing</UiLabel>
    </div>

    <UiChat class="h-80">
      <UiChatMessage
        v-for="turn in turns"
        :key="turn.id"
        :align="turn.mine ? 'end' : 'start'"
        :variant="turn.mine ? 'default' : 'secondary'"
      >
        <UiChatMessageAvatar v-if="!turn.mine" src="https://i.pravatar.cc/80?img=12" name="Petr Svoboda" />
        <UiChatMessageBubble v-for="message in turn.messages" :key="message.id" :typing="message.typing">
          <UiChatMessageBubbleContent>{{ message.text }}</UiChatMessageBubbleContent>
        </UiChatMessageBubble>
      </UiChatMessage>
      <!-- Where my newest message is; it shows while that's the newest in the chat -->
      <UiChatStatus v-if="mine" align="end" :status="mine.status ?? 'sent'">{{ readAt }}</UiChatStatus>
    </UiChat>
    <form class="flex gap-2" @submit.prevent="send">
      <UiInput v-model="draft" placeholder="Write a message..." />
      <UiButton type="submit">Send</UiButton>
    </form>
  </div>
</template>
