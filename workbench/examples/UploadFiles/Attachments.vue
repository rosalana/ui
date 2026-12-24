<script setup lang="ts">
import { ref } from "vue";
import { UploadFiles, UiButton, UiLabel, useSonner } from "@rosalana/ui";
import type { UploadFilesRejection } from "@rosalana/ui";

const sonner = useSonner();

const files = ref<File[]>([]);
const processing = ref(false);
const progress = ref<number>();

const reasons = {
  type: "is not a PDF or an image",
  size: "is larger than 5 MB",
  limit: "doesn't fit, 4 files at most",
};

function rejected(rejections: UploadFilesRejection[]) {
  rejections.forEach(({ file, reason }) =>
    sonner.error(`${file.name} ${reasons[reason]}`),
  );
}

// Stands in for the request the real form sends.
function submit() {
  processing.value = true;
  progress.value = 0;

  const timer = setInterval(() => {
    progress.value = Math.min(100, progress.value! + 8);
    if (progress.value < 100) return;

    clearInterval(timer);
    setTimeout(() => {
      processing.value = false;
      progress.value = undefined;
      files.value = [];
      sonner.success("Documents shared with the project");
    }, 600);
  }, 150);
}
</script>

<template>
  <form class="flex w-full max-w-md flex-col gap-3" @submit.prevent="submit">
    <UiLabel>Project documents</UiLabel>
    <UploadFiles
      v-model="files"
      accept="application/pdf,image/*"
      :max-size="5 * 1024 * 1024"
      :max-files="4"
      :processing="processing"
      :progress="progress"
      title="Drop the contract and the signed NDAs"
      @rejected="rejected"
    />
    <UiButton type="submit" :loading="processing" :disabled="!files.length" class="self-end">
      Send documents
    </UiButton>
  </form>
</template>
