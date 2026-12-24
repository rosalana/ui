<script setup lang="ts">
import { ref } from "vue";
import { UploadFiles, UiLabel, useSonner } from "@rosalana/ui";

const sonner = useSonner();

// Stands in for useForm: processing is on during the whole visit, progress only while the file is sent.
const members = ref<File[]>([]);
const processing = ref(false);
const progress = ref<{ percentage: number } | null>(null);

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

async function submit() {
  processing.value = true;
  await wait(500);

  for (let percentage = 0; percentage <= 100; percentage += 5) {
    progress.value = { percentage };
    await wait(90);
  }
  await wait(600);

  processing.value = false;
  progress.value = null;
  members.value = [];
  sonner.success("Members imported");
}
</script>

<template>
  <div class="flex w-full max-w-md flex-col gap-3">
    <UiLabel>Member import</UiLabel>
    <UploadFiles
      v-model="members"
      :multiple="false"
      accept=".csv,.xlsx"
      title="Drop the members spreadsheet"
      subtext="The import starts right away"
      :disabled="processing"
      :processing="processing"
      :progress="progress"
      @added="submit"
    />
  </div>
</template>
