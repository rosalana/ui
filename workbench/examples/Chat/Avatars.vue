<script setup lang="ts">
import { ref } from "vue";
import {
  UiChat,
  UiChatMessage,
  UiChatMessageAvatar,
  UiChatMessageBubble,
  UiChatMessageBubbleContent,
  UiLabel,
  UiSelect,
  UiSelectContent,
  UiSelectItem,
  UiSelectTrigger,
  UiSelectValue,
} from "@rosalana/ui";

// Who gets an avatar: nobody, the current user, the other person, or both
const avatars = ref<string[]>(["other"]);

const me = { name: "Adam Král", src: "https://i.pravatar.cc/80?img=15" };
const lucie = { name: "Lucie Horáková", src: "https://i.pravatar.cc/80?img=45" };
</script>

<template>
  <div class="flex w-full max-w-md flex-col gap-3">
    <div class="flex items-center justify-end gap-2">
      <UiLabel for="chat-avatars">Avatars</UiLabel>
      <UiSelect v-model="avatars" multiple>
        <UiSelectTrigger id="chat-avatars" class="w-44">
          <UiSelectValue placeholder="None" />
        </UiSelectTrigger>
        <UiSelectContent>
          <UiSelectItem value="mine">Mine</UiSelectItem>
          <UiSelectItem value="other">Lucie's</UiSelectItem>
        </UiSelectContent>
      </UiSelect>
    </div>

    <UiChat class="h-80">
      <UiChatMessage variant="secondary">
        <UiChatMessageAvatar v-if="avatars.includes('other')" v-bind="lucie" />
        <UiChatMessageBubble>
          <UiChatMessageBubbleContent>Morning! Is the staging workspace free today?</UiChatMessageBubbleContent>
        </UiChatMessageBubble>
        <UiChatMessageBubble>
          <UiChatMessageBubbleContent>I'd like to test the new billing flow there.</UiChatMessageBubbleContent>
        </UiChatMessageBubble>
      </UiChatMessage>

      <UiChatMessage align="end">
        <UiChatMessageAvatar v-if="avatars.includes('mine')" v-bind="me" />
        <UiChatMessageBubble>
          <UiChatMessageBubbleContent>It is, go ahead.</UiChatMessageBubbleContent>
        </UiChatMessageBubble>
        <UiChatMessageBubble>
          <UiChatMessageBubbleContent>Just reset the test cards when you're done.</UiChatMessageBubbleContent>
        </UiChatMessageBubble>
      </UiChatMessage>

      <UiChatMessage variant="secondary">
        <UiChatMessageAvatar v-if="avatars.includes('other')" v-bind="lucie" />
        <UiChatMessageBubble>
          <UiChatMessageBubbleContent>Will do, thanks!</UiChatMessageBubbleContent>
        </UiChatMessageBubble>
      </UiChatMessage>
    </UiChat>
  </div>
</template>
