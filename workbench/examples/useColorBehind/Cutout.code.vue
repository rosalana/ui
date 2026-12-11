<script setup lang="ts">
import { ref } from "vue";
import { UiAvatar, UiAvatarImage, useColorBehind } from "@rosalana/ui";

const surface = ref("#e0e7ff");
const avatar = ref<HTMLElement | null>(null);
// surface changes the background, so it's the watch source
const { color } = useColorBehind(avatar, surface);
</script>

<template>
  <div :style="{ backgroundColor: surface }">
    <div ref="avatar" class="relative">
      <UiAvatar>
        <UiAvatarImage src="/avatars/lucie.jpg" alt="Lucie Nová" />
      </UiAvatar>
      <span class="absolute end-0 bottom-0 size-3 rounded-full bg-success ring-3 ring-(--cutout)" :style="{ '--cutout': color }" />
    </div>
  </div>
</template>
