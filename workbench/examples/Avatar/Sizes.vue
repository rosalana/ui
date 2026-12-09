<script setup lang="ts">
import { UiAvatar, UiAvatarFallback, UiAvatarImage } from "@rosalana/ui";

const photo = "https://i.pravatar.cc/160?img=47";
</script>

<template>
  <div class="flex flex-wrap items-center justify-center gap-4">
    <UiAvatar size="sm">
      <UiAvatarImage :src="photo" alt="Ada Lovelace" />
      <UiAvatarFallback name="Ada Lovelace" />
    </UiAvatar>
    <UiAvatar>
      <UiAvatarImage :src="photo" alt="Ada Lovelace" />
      <UiAvatarFallback name="Ada Lovelace" />
    </UiAvatar>
    <UiAvatar size="lg">
      <UiAvatarImage :src="photo" alt="Ada Lovelace" />
      <UiAvatarFallback name="Ada Lovelace" />
    </UiAvatar>
    <UiAvatar size="xl">
      <UiAvatarImage :src="photo" alt="Ada Lovelace" />
      <UiAvatarFallback name="Ada Lovelace" />
    </UiAvatar>
  </div>
</template>
