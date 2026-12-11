<script setup lang="ts">
interface Props {
  /**
   * What the person reacted with. Reactions of the same value count together; it shows as text, an
   * emoji, unless the reaction holds its own look, like a UiIcon.
   */
  value: string;
}

defineProps<Props>();

/*
 * One person's reaction. UiChatMessageBubbleReactions gathers them into one pill, counted by their
 * value. What it holds is its look, and UiChatMessageBubbleReactionAvatar, shown in place of the
 * count while it's the only one.
 */
</script>

<template>
  <slot />
</template>
