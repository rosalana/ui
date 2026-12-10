<script setup lang="ts">
import { ref } from "vue";
import { UiLabel, UiTagInput, UiTagInputInput, UiTagInputItem, type TagInputRejection } from "@rosalana/ui";

const emails = ref(["anna@acme.com"]);
const error = ref("");

const isEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

const messages: Record<TagInputRejection, string> = {
  invalid: "That doesn't look like an e-mail address.",
  duplicate: "This person is already on the list.",
  max: "You can invite up to 5 people at once.",
  strict: "",
};

function onInvalid(value: string, reason: TagInputRejection) {
  error.value = `${messages[reason]}`;
}
</script>

<template>
  <div class="flex w-full max-w-sm flex-col gap-1.5">
    <UiLabel for="invite-emails">Invite by e-mail</UiLabel>
    <!-- Paste "jan@acme.com, eva@acme.com" to add both at once -->
    <UiTagInput
      v-model="emails"
      :validate="isEmail"
      :max="5"
      :variant="error ? 'destructive' : 'default'"
      @invalid="onInvalid"
      @update:model-value="error = ''"
    >
      <UiTagInputItem v-for="email in emails" :key="email" :value="email" />
      <UiTagInputInput id="invite-emails" placeholder="name@company.com" @input="error = ''" />
    </UiTagInput>
    <p v-if="error" class="text-xs text-destructive">{{ error }}</p>
    <p v-else class="text-xs text-theme">{{ emails.length }} of 5 invites</p>
  </div>
</template>
