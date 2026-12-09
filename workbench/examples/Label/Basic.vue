<script setup lang="ts">
import { ref } from "vue";
import { UiCheckbox, UiInput, UiLabel, UiSwitch } from "@rosalana/ui";

const name = ref("");
</script>

<template>
  <div class="grid w-full max-w-sm gap-5">
    <div class="grid gap-2">
      <UiLabel for="full-name">Full name</UiLabel>
      <UiInput id="full-name" v-model="name" placeholder="Anna Novak" />
    </div>

    <div class="flex items-center gap-2">
      <UiCheckbox id="weekly-report" />
      <UiLabel for="weekly-report">Email me the weekly report</UiLabel>
    </div>

    <div class="flex items-center justify-between gap-4">
      <UiLabel for="public-profile">Public profile</UiLabel>
      <UiSwitch id="public-profile" />
    </div>
  </div>
</template>
