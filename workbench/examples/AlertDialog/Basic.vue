<script setup lang="ts">
import { ref } from "vue";
import {
  UiAlertDialog,
  UiAlertDialogAction,
  UiAlertDialogCancel,
  UiAlertDialogContent,
  UiAlertDialogDescription,
  UiAlertDialogFooter,
  UiAlertDialogHeader,
  UiAlertDialogIcon,
  UiAlertDialogTitle,
  UiAlertDialogTrigger,
  UiButton,
} from "@rosalana/ui";

const published = ref(false);
</script>

<template>
  <UiAlertDialog>
    <UiAlertDialogTrigger as-child>
      <UiButton :variant="published ? 'secondary' : 'default'">
        {{ published ? "Report published" : "Publish report" }}
      </UiButton>
    </UiAlertDialogTrigger>
    <UiAlertDialogContent>
      <UiAlertDialogHeader>
        <UiAlertDialogIcon icon="lucide:megaphone" />
        <UiAlertDialogTitle>Publish the Q3 report?</UiAlertDialogTitle>
        <UiAlertDialogDescription>
          Everyone in the workspace will be able to read it. You can still edit the
          report after it is published.
        </UiAlertDialogDescription>
      </UiAlertDialogHeader>
      <UiAlertDialogFooter>
        <UiAlertDialogCancel>Not yet</UiAlertDialogCancel>
        <UiAlertDialogAction @click="published = true">Publish</UiAlertDialogAction>
      </UiAlertDialogFooter>
    </UiAlertDialogContent>
  </UiAlertDialog>
</template>
