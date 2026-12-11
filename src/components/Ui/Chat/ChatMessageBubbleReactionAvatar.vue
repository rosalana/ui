<script setup lang="ts">
import { tv, type ClassValue } from "tailwind-variants";
import UiAvatar from "../Avatar/Avatar.vue";
import UiAvatarImage from "../Avatar/AvatarImage.vue";
import UiAvatarFallback from "../Avatar/AvatarFallback.vue";
import UiAvatarLoading from "../Avatar/AvatarLoading.vue";

const chatMessageBubbleReactionAvatar = tv({
  base: "size-4 text-[7px] font-semibold [&_[data-slot=avatar-fallback]]:border-0",
});

interface Props {
  /** The picture of who reacted. */
  src?: string;
  /** Who reacted, for the initials and the picture's description. */
  name?: string;
  class?: ClassValue;
}

const props = defineProps<Props>();
</script>

<template>
  <UiAvatar data-slot="chat-message-bubble-reaction-avatar" :class="chatMessageBubbleReactionAvatar({ class: props.class })">
    <!-- Inside a UiChatMessageBubbleReaction, shown in place of the count while it's the only one -->
    <UiAvatarImage v-if="src" :src="src" :alt="name ?? ''" />
    <UiAvatarLoading v-if="src" />
    <UiAvatarFallback :name="name" />
  </UiAvatar>
</template>
