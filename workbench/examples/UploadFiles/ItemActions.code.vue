<script setup lang="ts">
import { ref } from "vue";
import { router } from "@inertiajs/vue3";
import { UploadFiles, UiButton } from "@rosalana/ui";
import type { UploadFilesContext } from "@rosalana/ui";

const files = ref<File[]>([]);

// visit connects the Inertia visit to the row: its progress, result and errors.
function upload(file: File, { visit }: UploadFilesContext) {
  router.post("/expense-receipts", { receipt: file }, visit);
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
