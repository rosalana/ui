<script setup lang="ts">
import { computed, ref } from "vue";
import {
  UiButton,
  UiLabel,
  UiTagInput,
  UiTagInputContent,
  UiTagInputInput,
  UiTagInputItem,
  UiTagInputOption,
  useSonner,
} from "@rosalana/ui";

const sonner = useSonner();

// People from other workspaces are suggested, anyone else is invited by e-mail
const colleagues = ["anna@acme.com", "jan@acme.com", "eva@acme.com", "petr@acme.com"];
const emails = ref<string[]>([]);
const sending = ref(false);

const isEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
const external = (email: string) => !email.endsWith("@acme.com");

const label = computed(() => (emails.value.length > 1 ? `Invite ${emails.value.length} people` : "Invite"));

function invite() {
  sending.value = true;
  setTimeout(() => {
    sonner.success(`${emails.value.length === 1 ? emails.value[0] : `${emails.value.length} people`} invited to Design Studio`);
    emails.value = [];
    sending.value = false;
  }, 600);
}
</script>

<template>
  <form class="flex w-full max-w-md flex-col gap-3 rounded-2xl border border-border p-4" @submit.prevent="invite">
    <div class="flex flex-col gap-1.5">
      <UiLabel for="invite-people">Invite to Design Studio</UiLabel>
      <UiTagInput v-model="emails" :validate="isEmail" :max="10">
        <UiTagInputItem v-for="email in emails" :key="email" :value="email" :color="external(email) ? 'amber' : undefined" />
        <UiTagInputInput id="invite-people" placeholder="Name or e-mail…" />
        <UiTagInputContent>
          <UiTagInputOption v-for="colleague in colleagues" :key="colleague" :value="colleague" />
        </UiTagInputContent>
      </UiTagInput>
      <p class="text-xs text-theme">Addresses outside acme.com are marked, they join as guests.</p>
    </div>
    <div class="flex justify-end">
      <UiButton type="submit" :disabled="!emails.length" :loading="sending">{{ label }}</UiButton>
    </div>
  </form>
</template>
