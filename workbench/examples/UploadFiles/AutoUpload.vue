<script setup lang="ts">
import { ref } from "vue";
import { UploadFiles, UiButton, UiLabel, useSonner } from "@rosalana/ui";
import type { UploadFilesContext } from "@rosalana/ui";

const sonner = useSonner();

const files = ref<File[]>([]);
const processing = ref(false);
const failedOnce = new Set<string>();

// Stands in for the request that sends one file. The second file fails the first time.
let sent = 0;

function upload(file: File, { progress, signal }: UploadFilesContext) {
  const fails = ++sent === 2 && !failedOnce.has(file.name);
  if (fails) failedOnce.add(file.name);

  return new Promise<{ id: number }>((resolve, reject) => {
    let percent = 0;
    const timer = setInterval(() => {
      percent += 4 + Math.random() * 10;
      progress(Math.min(100, percent));

      if (fails && percent > 60) {
        clearInterval(timer);
        reject(new Error("The connection was lost"));
      } else if (percent >= 100) {
        clearInterval(timer);
        resolve({ id: Date.now() });
      }
    }, 160);

    signal.addEventListener("abort", () => clearInterval(timer));
  });
}
</script>

<template>
  <div class="flex w-full max-w-md flex-col gap-3">
    <UiLabel>Report attachments</UiLabel>
    <UploadFiles
      v-model="files"
      v-model:processing="processing"
      :upload="upload"
      auto-upload
      title="Drop the report attachments"
      :max-size="20 * 1024 * 1024"
    />
    <UiButton
      class="self-end"
      :disabled="processing || !files.length"
      @click="sonner.success('Report published')"
    >
      {{ processing ? "Waiting for the uploads..." : "Publish report" }}
    </UiButton>
  </div>
</template>
