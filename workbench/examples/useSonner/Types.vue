<script setup lang="ts">
import { UiButton, useSonner } from "@rosalana/ui";

const sonner = useSonner();
</script>

<template>
  <div class="flex flex-wrap justify-center gap-2">
    <UiButton variant="outline" @click="sonner.default('Draft saved')">Default</UiButton>
    <UiButton
      variant="outline"
      @click="sonner.info('Weekly sync starts at 10:00', { description: 'Attendees get a reminder 15 minutes before.' })"
    >
      Info
    </UiButton>
    <UiButton
      variant="outline"
      @click="sonner.success('Eva joined the workspace', { description: 'She can now see all shared projects.' })"
    >
      Success
    </UiButton>
    <UiButton
      variant="outline"
      @click="sonner.warning('Only 2 seats left', { description: 'Upgrade your plan to invite more people.' })"
    >
      Warning
    </UiButton>
    <UiButton
      variant="outline"
      @click="sonner.error('Could not send the invoice', { description: 'The client has no billing email.' })"
    >
      Error
    </UiButton>
    <UiButton variant="outline" @click="sonner.loading('Generating the report…', { duration: 3000 })">
      Loading
    </UiButton>
    <UiButton
      variant="outline"
      @click="sonner.default('Project starred', { icon: 'lucide:star', description: 'A custom icon replaces the type icon.' })"
    >
      Custom icon
    </UiButton>
  </div>
</template>
