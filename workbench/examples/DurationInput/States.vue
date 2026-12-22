<script setup lang="ts">
import { ref } from "vue";
import { UiDurationInput, UiLabel } from "@rosalana/ui";

const empty = ref<number | null>(null);
const locked = ref<number | null>(600);
</script>

<template>
  <div class="grid w-full max-w-xl gap-4 sm:grid-cols-3">
    <div class="flex flex-col gap-1.5">
      <UiLabel for="duration-invalid">Destructive</UiLabel>
      <UiDurationInput id="duration-invalid" v-model="empty" variant="destructive" />
    </div>
    <div class="flex flex-col gap-1.5">
      <UiLabel for="duration-disabled">Disabled</UiLabel>
      <UiDurationInput id="duration-disabled" v-model="locked" disabled />
    </div>
    <div class="flex flex-col gap-1.5">
      <UiLabel for="duration-readonly">Read-only</UiLabel>
      <UiDurationInput id="duration-readonly" v-model="locked" readonly />
    </div>
  </div>
</template>
