<script setup lang="ts">
import { UiInput, UiLabel } from "@rosalana/ui";
</script>

<template>
  <div class="grid w-full max-w-sm gap-5">
    <div class="grid gap-2">
      <UiLabel for="workspace">Workspace</UiLabel>
      <UiInput id="workspace" model-value="Acme Studio" disabled />
    </div>
    <div class="grid gap-2">
      <UiLabel for="invite-code">Invite code</UiLabel>
      <UiInput id="invite-code" model-value="ACME-4821" readonly />
    </div>
  </div>
</template>
