<script setup lang="ts">
import { UiButton, useConfirm, useSonner } from "@rosalana/ui";

const { confirm } = useConfirm();
const sonner = useSonner();

async function removeMember() {
  const confirmed = await confirm({
    title: "Remove Eva Novak?",
    description: "Eva loses access to the workspace and her open tasks are unassigned.",
    icon: "lucide:trash-2",
    confirm: "Remove member",
    cancel: "Keep member",
    danger: true,
  });
  if (!confirmed) return;

  sonner.success("Eva Novak removed");
}

async function leave() {
  if (!(await confirm("Leave without saving?"))) return;

  sonner.default("Changes discarded");
}
</script>

<template>
  <div class="flex flex-wrap justify-center gap-2">
    <UiButton variant="destructive" @click="removeMember">Remove member</UiButton>
    <UiButton variant="outline" @click="leave">Leave page</UiButton>
  </div>
</template>
