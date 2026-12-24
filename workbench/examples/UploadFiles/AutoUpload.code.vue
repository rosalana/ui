<script setup lang="ts">
import { ref } from "vue";
import { useForm, useHttp } from "@inertiajs/vue3";
import { UploadFiles, UiButton, UiLabel } from "@rosalana/ui";
import type { UploadFilesContext } from "@rosalana/ui";

type Attachment = { id: number };

const props = defineProps<{ report: { id: number } }>();

const files = ref<File[]>([]);
const processing = ref(false);

const form = useForm<{ attachments: number[] }>({ attachments: [] });

// Sends one file, the block calls it for each of them. visit connects the request to the row.
function upload(file: File, { visit }: UploadFilesContext) {
  return useHttp<{ file: File }, Attachment>({ file }).post("/attachments", visit);
}

function uploaded(_file: File, response: unknown) {
  form.attachments.push((response as Attachment).id);
}

// The response is there only if the file has already reached the server.
function removed(_file: File, response?: unknown) {
  if (!response) return;
  const { id } = response as Attachment;
  form.attachments = form.attachments.filter((attachment) => attachment !== id);
  useHttp().delete(`/attachments/${id}`);
}
</script>

<template>
  <form
    class="flex w-full max-w-md flex-col gap-3"
    @submit.prevent="form.post(`/reports/${props.report.id}/publish`)"
  >
    <UiLabel>Report attachments</UiLabel>
    <UploadFiles
      v-model="files"
      v-model:processing="processing"
      :upload="upload"
      auto-upload
      title="Drop the report attachments"
      :max-size="20 * 1024 * 1024"
      @uploaded="uploaded"
      @removed="removed"
    />
    <UiButton
      type="submit"
      class="self-end"
      :loading="form.processing"
      :disabled="processing || !files.length"
    >
      {{ processing ? "Waiting for the uploads..." : "Publish report" }}
    </UiButton>
  </form>
</template>
