<script setup lang="ts">
import { ref } from "vue";
import {
  UiLabel,
  UiSelect,
  UiSelectContent,
  UiSelectItem,
  UiSelectTrigger,
  UiSelectValue,
} from "@rosalana/ui";

const plan = ref<string>();
</script>

<template>
  <div class="flex w-full max-w-xs flex-col gap-1.5">
    <UiLabel for="billing-plan">Billing plan</UiLabel>
    <UiSelect v-model="plan">
      <UiSelectTrigger id="billing-plan">
        <UiSelectValue placeholder="Pick a plan" />
      </UiSelectTrigger>
      <UiSelectContent>
        <UiSelectItem value="free">Free</UiSelectItem>
        <UiSelectItem value="starter">Starter</UiSelectItem>
        <UiSelectItem value="business">Business</UiSelectItem>
        <UiSelectItem value="enterprise">Enterprise</UiSelectItem>
      </UiSelectContent>
    </UiSelect>
  </div>
</template>
