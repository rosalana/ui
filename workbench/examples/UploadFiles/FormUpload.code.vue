<script setup lang="ts">
import { useForm } from "@inertiajs/vue3";
import { UploadFiles, UiLabel } from "@rosalana/ui";

const form = useForm<{ members: File[] }>({ members: [] });

function submit() {
  form.post("/members/import", {
    preserveScroll: true,
    onSuccess: () => form.reset(),
  });
}
</script>

<template>
  <div class="flex w-full max-w-md flex-col gap-3">
    <UiLabel>Member import</UiLabel>
    <UploadFiles
      v-model="form.members"
      :multiple="false"
      accept=".csv,.xlsx"
      title="Drop the members spreadsheet"
      subtext="The import starts right away"
      :disabled="form.processing"
      :processing="form.processing"
      :progress="form.progress"
      @added="submit"
    />
    <p v-if="form.errors.members" class="text-sm text-destructive">{{ form.errors.members }}</p>
  </div>
</template>
