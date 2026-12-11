<script setup lang="ts">
import { ref } from "vue";
import {
  UiLabel,
  UiChatMessage,
  UiChatMessageAvatar,
  UiChatMessageBubble,
  UiChatMessageBubbleContent,
  UiChat,
  UiSelect,
  UiSelectContent,
  UiSelectItem,
  UiSelectTrigger,
  UiSelectValue,
  type ChatMessageVariant,
} from "@rosalana/ui";

const variant = ref<ChatMessageVariant>("default");
</script>

<template>
  <div class="flex w-full max-w-md flex-col gap-3">
    <div class="flex items-center justify-end gap-2">
      <UiLabel for="message-variant">Your messages</UiLabel>
      <UiSelect v-model="variant">
        <UiSelectTrigger id="message-variant" class="w-36">
          <UiSelectValue />
        </UiSelectTrigger>
        <UiSelectContent>
          <UiSelectItem value="default">default</UiSelectItem>
          <UiSelectItem value="secondary">secondary</UiSelectItem>
          <UiSelectItem value="outline">outline</UiSelectItem>
          <UiSelectItem value="destructive">destructive</UiSelectItem>
        </UiSelectContent>
      </UiSelect>
    </div>

    <UiChat class="h-80">
      <UiChatMessage variant="secondary">
        <UiChatMessageAvatar src="https://i.pravatar.cc/80?img=47" name="Jana Nováková" />
        <UiChatMessageBubble>
          <UiChatMessageBubbleContent>Hi! The Q4 report for the Northwind workspace is ready for review.</UiChatMessageBubbleContent>
        </UiChatMessageBubble>
        <UiChatMessageBubble>
          <UiChatMessageBubbleContent>I've added the churn numbers you asked for.</UiChatMessageBubbleContent>
        </UiChatMessageBubble>
      </UiChatMessage>

      <UiChatMessage align="end" :variant="variant">
        <UiChatMessageBubble>
          <UiChatMessageBubbleContent>Perfect, thank you!</UiChatMessageBubbleContent>
        </UiChatMessageBubble>
        <UiChatMessageBubble>
          <UiChatMessageBubbleContent>I'll go through it before the standup.</UiChatMessageBubbleContent>
        </UiChatMessageBubble>
        <UiChatMessageBubble>
          <UiChatMessageBubbleContent>Can you share it with the billing team too?</UiChatMessageBubbleContent>
        </UiChatMessageBubble>
      </UiChatMessage>

      <UiChatMessage variant="secondary">
        <UiChatMessageAvatar src="https://i.pravatar.cc/80?img=47" name="Jana Nováková" />
        <UiChatMessageBubble>
          <UiChatMessageBubbleContent>Sure, sending it over now.</UiChatMessageBubbleContent>
        </UiChatMessageBubble>
      </UiChatMessage>
    </UiChat>
  </div>
</template>
