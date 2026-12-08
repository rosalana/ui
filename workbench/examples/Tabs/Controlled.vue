<script setup lang="ts">
import { ref } from "vue";
import { UiButton, UiTabs, UiTabsContent, UiTabsList, UiTabsTrigger } from "@rosalana/ui";

const steps = ["workspace", "invite", "review"];
const step = ref("workspace");

function next() {
  const index = steps.indexOf(step.value);
  step.value = steps[Math.min(index + 1, steps.length - 1)];
}
</script>

<template>
  <UiTabs v-model="step" class="w-full max-w-md">
    <UiTabsList aria-label="Workspace setup">
      <UiTabsTrigger value="workspace">Workspace</UiTabsTrigger>
      <UiTabsTrigger value="invite">Invite</UiTabsTrigger>
      <UiTabsTrigger value="review">Review</UiTabsTrigger>
    </UiTabsList>
    <UiTabsContent value="workspace" class="text-sm">
      Name the workspace and pick its address.
    </UiTabsContent>
    <UiTabsContent value="invite" class="text-sm">
      Invite your teammates by email, they get access right away.
    </UiTabsContent>
    <UiTabsContent value="review" class="text-sm">
      Everything looks good. Create the workspace when you are ready.
    </UiTabsContent>
    <UiButton class="self-start" size="sm" :disabled="step === 'review'" @click="next">
      Continue
    </UiButton>
  </UiTabs>
</template>
