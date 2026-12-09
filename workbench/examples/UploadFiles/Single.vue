<script setup lang="ts">
import { ref } from "vue";
import { UploadFiles, UiLabel } from "@rosalana/ui";

const contacts = ref<File[]>([]);
</script>

<template>
  <div class="grid w-full max-w-md gap-6">
    <div class="flex flex-col gap-3">
      <UiLabel>Contact import</UiLabel>
      <UploadFiles
        v-model="contacts"
        :multiple="false"
        accept=".csv,.xlsx"
        title="Drop the contacts spreadsheet"
        subtext="A new file replaces the previous one"
      />
    </div>

    <div class="flex flex-col gap-3">
      <UiLabel>Quarterly report</UiLabel>
      <UploadFiles disabled title="Uploads are closed" subtext="The quarter has been closed" />
    </div>
  </div>
</template>
