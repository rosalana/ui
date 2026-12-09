<script setup lang="ts">
import { ref } from "vue";
import { UiAvatar, UiAvatarFallback, UiAvatarImage, UiAvatarLoading, UiButton } from "@rosalana/ui";

const photo = "https://i.pravatar.cc/160?img=32";

const uploading = ref(false);

// Stands in for the request that uploads the new picture.
function upload() {
  uploading.value = true;
  setTimeout(() => (uploading.value = false), 1500);
}
</script>

<template>
  <div class="flex flex-col items-center gap-4">
    <UiAvatar size="xl">
      <UiAvatarImage :src="photo" alt="Your profile picture" />
      <UiAvatarFallback name="Ada Lovelace" />
      <UiAvatarLoading :loading="uploading" />
    </UiAvatar>
    <UiButton variant="outline" size="sm" :loading="uploading" @click="upload">
      Change picture
    </UiButton>
  </div>
</template>
