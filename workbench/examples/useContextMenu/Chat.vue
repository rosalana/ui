<script setup lang="ts">
import { computed, nextTick, ref, useTemplateRef } from "vue";
import { UiAvatar, UiAvatarFallback, UiButton, UiIcon, UiInput, useContextMenu } from "@rosalana/ui";

type Message = {
  id: number;
  author: string;
  time: string;
  text: string;
  pinned?: boolean;
  link?: string;
  reply?: string;
};

const ME = "You";
let nextId = 4;

const messages = ref<Message[]>([
  { id: 1, author: "Anna", time: "09:58", text: "Standup moved to 10:30, agenda here:", link: "https://native-menu.example", pinned: true },
  { id: 2, author: ME, time: "10:01", text: "Thanks, I'll update the release notes before then." },
  { id: 3, author: "Mia", time: "10:05", text: "Can someone share the latest sales report?" },
]);

const draft = ref("");
const replyTo = ref<Message | null>(null);
const editing = ref<Message | null>(null);
const list = useTemplateRef("list");

function focusField() {
  nextTick(() => document.getElementById("chat-message")?.focus());
}

function send() {
  const text = draft.value.trim();
  if (!text) return;
  if (editing.value) {
    editing.value.text = text;
  } else {
    messages.value.push({ id: nextId++, author: ME, time: "now", text, reply: replyTo.value?.text });
    nextTick(() => list.value?.scrollTo({ top: list.value.scrollHeight, behavior: "smooth" }));
  }
  cancel();
}

function cancel() {
  draft.value = "";
  replyTo.value = null;
  editing.value = null;
}

const bubbles = useTemplateRef<HTMLElement[]>("bubbles");

// The items depend on the message: your own can be edited and deleted, others can be replied to
useContextMenu(bubbles, (bubble) => {
  const message = messages.value.find((m) => m.id === Number(bubble.dataset.message))!;
  const mine = message.author === ME;
  return [
    { label: "Reply", icon: "lucide:reply", hidden: mine, onClick: () => ((editing.value = null), (replyTo.value = message), focusField()) },
    { label: "Copy text", icon: "lucide:copy", onClick: () => navigator.clipboard?.writeText(message.text) },
    { label: message.pinned ? "Unpin" : "Pin", icon: message.pinned ? "lucide:pin-off" : "lucide:pin", onClick: () => (message.pinned = !message.pinned) },
    { label: "Edit", icon: "lucide:pencil", hidden: !mine, onClick: () => ((replyTo.value = null), (editing.value = message), (draft.value = message.text), focusField()) },
    { divider: true },
    { label: "Delete", icon: "lucide:trash-2", danger: true, hidden: !mine, onClick: () => messages.value.splice(messages.value.indexOf(message), 1) },
  ];
});

const pinned = computed(() => messages.value.filter((m) => m.pinned).length);
</script>

<template>
  <div class="flex w-full max-w-sm flex-col overflow-hidden rounded-2xl border border-border bg-background">
    <div class="flex items-center gap-2 border-b border-border px-4 py-3">
      <UiIcon name="lucide:hash" class="size-4 text-theme" />
      <span class="flex-1 text-sm font-medium">product-team</span>
      <span v-if="pinned" class="flex items-center gap-1 text-xs text-theme">
        <UiIcon name="lucide:pin" class="size-3" /> {{ pinned }}
      </span>
    </div>

    <div ref="list" class="flex h-72 flex-col gap-3 overflow-y-auto px-4 py-3">
      <div
        v-for="message in messages"
        :key="message.id"
        class="flex items-end gap-2"
        :class="message.author === ME ? 'flex-row-reverse' : ''"
      >
        <UiAvatar v-if="message.author !== ME" size="sm">
          <UiAvatarFallback :name="message.author" />
        </UiAvatar>
        <div class="flex max-w-[78%] flex-col gap-1" :class="message.author === ME ? 'items-end' : 'items-start'">
          <span class="flex items-center gap-1.5 px-1 text-xs text-theme">
            <span v-if="message.pinned" class="flex items-center gap-0.5 text-primary">
              <UiIcon name="lucide:pin" class="size-3" /> Pinned ·
            </span>
            {{ message.author === ME ? "" : `${message.author} · ` }}{{ message.time }}
          </span>
          <div
            ref="bubbles"
            :data-message="message.id"
            class="rounded-2xl px-3 py-2 text-sm"
            :class="message.author === ME ? 'rounded-br-md bg-primary text-primary-foreground' : 'rounded-bl-md bg-muted'"
          >
            <p v-if="message.reply" class="mb-1 border-l-2 border-current/40 pl-2 text-xs opacity-75">{{ message.reply }}</p>
            {{ message.text }}
            <!-- data-prevent-context-menu: the link keeps the browser's own menu -->
            <a
              v-if="message.link"
              data-prevent-context-menu
              :href="message.link"
              target="_blank"
              class="mt-1 block font-medium text-primary underline underline-offset-2"
              @click.prevent
            >
              native-menu.example
            </a>
          </div>
        </div>
      </div>
    </div>

    <div class="border-t border-border p-3">
      <div v-if="replyTo || editing" class="mb-2 flex items-center gap-2 text-xs text-theme">
        <UiIcon :name="editing ? 'lucide:pencil' : 'lucide:reply'" class="size-3.5" />
        <span class="flex-1 truncate">{{ editing ? "Editing your message" : `Replying to ${replyTo?.author}` }}</span>
        <UiButton variant="ghost" size="xs" @click="cancel">Cancel</UiButton>
      </div>
      <form class="flex gap-2" @submit.prevent="send">
        <!-- Editable fields keep the browser's menu too, for copy and paste -->
        <UiInput id="chat-message" v-model="draft" placeholder="Message #product-team" class="flex-1" />
        <UiButton type="submit" size="icon" :disabled="!draft.trim()" aria-label="Send">
          <UiIcon name="lucide:send-horizontal" />
        </UiButton>
      </form>
    </div>
  </div>
</template>
