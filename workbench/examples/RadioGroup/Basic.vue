<script setup lang="ts">
import { ref } from "vue";
import { UiLabel, UiRadioGroup, UiRadioGroupItem } from "@rosalana/ui";

const plans = [
  { value: "free", label: "Free", hint: "One project and up to 3 members" },
  { value: "pro", label: "Pro", hint: "Unlimited projects and reports" },
  { value: "business", label: "Business", hint: "SSO, audit log and priority support" },
];

const plan = ref("pro");
</script>

<template>
  <div class="grid gap-3">
    <p id="plan-label" class="text-sm font-medium">Plan</p>
    <UiRadioGroup v-model="plan" aria-labelledby="plan-label">
      <div v-for="option in plans" :key="option.value" class="flex items-start gap-3">
        <UiRadioGroupItem :id="`plan-${option.value}`" :value="option.value" class="-mt-0.5" />
        <div class="grid gap-1">
          <UiLabel :for="`plan-${option.value}`">{{ option.label }}</UiLabel>
          <p class="text-sm text-theme">{{ option.hint }}</p>
        </div>
      </div>
    </UiRadioGroup>
  </div>
</template>
