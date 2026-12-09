<script setup lang="ts">
import { ref } from "vue";
import { UiButton, UiLabel, UiSwitch, useSonner } from "@rosalana/ui";

const sonner = useSonner();

const offline = ref(false);
const saving = ref(false);

// Stands in for the request that saves the settings.
function saveSettings() {
  return new Promise<{ changes: number }>((resolve, reject) =>
    setTimeout(
      () => (offline.value ? reject(new Error("offline")) : resolve({ changes: 3 })),
      1500,
    ),
  );
}

async function save() {
  saving.value = true;
  try {
    await sonner.promise(saveSettings, {
      loading: "Saving the settings…",
      success: (result) => `Settings saved, ${result.changes} changes`,
      error: { title: "Could not save the settings", description: "Check your connection and try again." },
    });
  } catch {
    // promise returns the original promise, so the rejection is still ours to handle.
  } finally {
    saving.value = false;
  }
}
</script>

<template>
  <div class="flex w-full max-w-sm flex-col gap-4">
    <div class="flex items-center justify-between gap-4">
      <UiLabel for="promise-offline">Simulate a lost connection</UiLabel>
      <UiSwitch id="promise-offline" v-model="offline" />
    </div>
    <UiButton :loading="saving" @click="save">Save settings</UiButton>
  </div>
</template>
