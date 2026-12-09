<script setup lang="ts">
import { UiLabel, UiTextarea } from "@rosalana/ui";
</script>

<template>
  <div class="grid w-full max-w-md gap-5">
    <div class="grid gap-2">
      <UiLabel for="policy">Expense policy</UiLabel>
      <UiTextarea
        id="policy"
        :rows="3"
        model-value="Expenses over 500 € need approval from a workspace admin. Attach a receipt to every claim."
        readonly
      />
    </div>
    <div class="grid gap-2">
      <UiLabel for="closed-note">Admin note</UiLabel>
      <UiTextarea id="closed-note" :rows="2" model-value="Claims for this month are closed." disabled />
    </div>
  </div>
</template>
