<script setup lang="ts">
import { ref } from "vue";
import { UiButton, useSonner } from "@rosalana/ui";

const sonner = useSonner();

const uploading = ref(false);

// Showing a toast with an existing id updates it in place, so one toast follows the whole upload.
function upload() {
  uploading.value = true;
  const id = "upload-files";
  const total = 4;
  let done = 0;

  sonner.loading(`Uploading files 0/${total}`, { id, duration: Infinity, dismissible: false });

  const timer = setInterval(() => {
    done++;
    if (done < total) {
      sonner.loading(`Uploading files ${done}/${total}`, { id, duration: Infinity, dismissible: false });
      return;
    }
    clearInterval(timer);
    sonner.success("Files uploaded", { id, description: "The project folder is up to date." });
    uploading.value = false;
  }, 900);
}
</script>

<template>
  <UiButton :loading="uploading" @click="upload">Upload project files</UiButton>
</template>
