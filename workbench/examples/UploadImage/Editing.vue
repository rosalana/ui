<script setup lang="ts">
import { ref } from "vue";
import { UploadImage, UiButton, UiInput, UiLabel } from "@rosalana/ui";

const name = ref("Acme Studio");
const logo = ref<File | null>(null);
const editing = ref(false);
</script>

<template>
  <form class="flex w-full max-w-sm flex-col gap-4" @submit.prevent>
    <UploadImage v-model="logo" v-model:editing="editing" :aspect-ratio="1" radius="full" />

    <!-- The rest of the form steps aside while the crop editor is open. -->
    <template v-if="!editing">
      <div class="flex flex-col gap-1.5">
        <UiLabel for="workspace-name">Workspace name</UiLabel>
        <UiInput id="workspace-name" v-model="name" />
      </div>
      <UiButton type="submit" class="self-end">Save workspace</UiButton>
    </template>
  </form>
</template>
