<script setup lang="ts">
import { UiAvatar, UiAvatarFallback, UiChip } from "@rosalana/ui";

const colors = ["blue", "emerald", "orange", "rose", "violet", "amber", "teal", "neutral"] as const;
</script>

<template>
  <div class="flex flex-wrap items-center justify-center gap-5">
    <UiChip v-for="color in colors" :key="color" :color="color" inset>
      <UiAvatar><UiAvatarFallback>{{ color.slice(0, 2).toUpperCase() }}</UiAvatarFallback></UiAvatar>
    </UiChip>
  </div>
</template>
