<script setup lang="ts">
import { motion } from "motion-v";
import { tv, type ClassValue } from "tailwind-variants";
import { CHAT_POP } from "./styles";
import UiAvatar from "../Avatar/Avatar.vue";
import UiAvatarImage from "../Avatar/AvatarImage.vue";
import UiAvatarFallback from "../Avatar/AvatarFallback.vue";
import UiAvatarLoading from "../Avatar/AvatarLoading.vue";

const chatMessageAvatar = tv({
  base: "size-8 text-xs",
});

interface Props {
  /** The picture of the sender. */
  src?: string;
  /** The sender's name, its initials show while the picture loads or without one. */
  name?: string;
  class?: ClassValue;
}

const props = defineProps<Props>();
</script>

<template>
  <motion.div
    layout="position"
    data-slot="chat-message-avatar"
    class="shrink-0"
    :initial="{ opacity: 0, scale: 0.5 }"
    :animate="{ opacity: 1, scale: 1 }"
    :exit="{ opacity: 0, scale: 0.5 }"
    :transition="CHAT_POP"
  >
    <UiAvatar :class="chatMessageAvatar({ class: props.class })">
      <slot>
        <UiAvatarImage v-if="src" :src="src" :alt="name ?? ''" />
        <UiAvatarLoading v-if="src" />
        <UiAvatarFallback :name="name" />
      </slot>
    </UiAvatar>
  </motion.div>
</template>
