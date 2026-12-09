<script setup lang="ts">
import { UiButton, UiIcon, useConfirm, useSonner } from "@rosalana/ui";

const { match } = useConfirm();
const sonner = useSonner();

async function deleteProject() {
  const confirmed = await match({
    title: "Delete Website Redesign?",
    description: "All tasks, files and comments are lost. Type the name to confirm.",
    match: "Website Redesign",
    placeholder: "Website Redesign",
    confirm: "Delete project",
    danger: true,
  });
  if (!confirmed) return;

  sonner.success("Website Redesign deleted");
}
</script>

<template>
  <UiButton variant="destructive" @click="deleteProject">
    <UiIcon name="lucide:trash-2" />
    Delete project
  </UiButton>
</template>
