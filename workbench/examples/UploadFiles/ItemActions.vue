<script setup lang="ts">
import { ref } from "vue";
import { UploadFiles, UiButton } from "@rosalana/ui";
import type { UploadFilesContext } from "@rosalana/ui";

const files = ref<File[]>([]);

// Stands in for the request that uploads one file.
async function upload(_file: File, { progress, signal }: UploadFilesContext) {
  for (let percent = 0; percent <= 100 && !signal.aborted; percent += 10) {
    progress(percent);
    await new Promise((resolve) => setTimeout(resolve, 120));
  }
}
</script>

<template>
  <div class="w-full max-w-md">
    <UploadFiles v-model="files" :upload="upload" title="Drop the expense receipts">
      <template #item-actions="{ status, start }">
        <UiButton v-if="status === 'waiting'" variant="outline" size="xs" type="button" @click="start">
          Send
        </UiButton>
      </template>
    </UploadFiles>
  </div>
</template>
