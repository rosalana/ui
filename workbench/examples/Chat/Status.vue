<script setup lang="ts">
import { ref } from "vue";
import {
  UiButton,
  UiIcon,
  UiChat,
  UiChatMessage,
  UiChatMessageBubble,
  UiChatMessageBubbleContent,
  UiChatMessageStatus,
  UiLabel,
  UiSelect,
  UiSelectContent,
  UiSelectItem,
  UiSelectTrigger,
  UiSelectValue,
  useDate,
  type ChatMessageState,
} from "@rosalana/ui";

const status = ref<ChatMessageState>("read");
// An answer after it: the status shows only under the newest message
const answered = ref(false);
const date = useDate();
const readAt = "2026-12-11T09:42:00Z";
</script>

<template>
  <div class="flex w-full max-w-md flex-col gap-3">
    <div class="flex items-center justify-end gap-2">
      <UiButton variant="outline" @click="answered = !answered">
        <UiIcon :name="answered ? 'lucide:minus' : 'lucide:plus'" />
        {{ answered ? "Remove answer" : "Add answer" }}
      </UiButton>
      <UiLabel for="chat-status">Status</UiLabel>
      <UiSelect v-model="status">
        <UiSelectTrigger id="chat-status" class="w-36">
          <UiSelectValue />
        </UiSelectTrigger>
        <UiSelectContent>
          <UiSelectItem v-for="value in ['sending', 'sent', 'delivered', 'read', 'failed']" :key="value" :value="value">
            {{ value }}
          </UiSelectItem>
        </UiSelectContent>
      </UiSelect>
    </div>

    <UiChat>
      <UiChatMessage align="end">
        <UiChatMessageBubble>
          <UiChatMessageBubbleContent>The March invoice is ready for review.</UiChatMessageBubbleContent>
        </UiChatMessageBubble>
        <!-- Older, so it doesn't show -->
        <UiChatMessageStatus status="read" />
      </UiChatMessage>

      <UiChatMessage variant="secondary">
        <UiChatMessageBubble>
          <UiChatMessageBubbleContent>Thanks, I'll go through it today.</UiChatMessageBubbleContent>
        </UiChatMessageBubble>
      </UiChatMessage>

      <UiChatMessage align="end">
        <UiChatMessageBubble>
          <UiChatMessageBubbleContent>I've added the two seats from last week too.</UiChatMessageBubbleContent>
        </UiChatMessageBubble>
        <UiChatMessageStatus :status="status">
          <template v-if="status === 'read'">{{ date.format(readAt, { timeStyle: "short" }) }}</template>
        </UiChatMessageStatus>
      </UiChatMessage>

      <UiChatMessage v-if="answered" variant="secondary">
        <UiChatMessageBubble>
          <UiChatMessageBubbleContent>Perfect, approving it now.</UiChatMessageBubbleContent>
        </UiChatMessageBubble>
      </UiChatMessage>
    </UiChat>
  </div>
</template>
