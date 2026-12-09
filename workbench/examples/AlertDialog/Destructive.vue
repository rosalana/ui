<script setup lang="ts">
import { ref } from "vue";
import {
  UiAlertDialog,
  UiAlertDialogActionDanger,
  UiAlertDialogCancel,
  UiAlertDialogContent,
  UiAlertDialogDescription,
  UiAlertDialogFooter,
  UiAlertDialogHeader,
  UiAlertDialogTitle,
  UiAlertDialogTrigger,
  UiButton,
} from "@rosalana/ui";

const members = ref(["Eliska Novakova", "Tomas Dvorak", "Jana Svobodova"]);

function remove(name: string) {
  members.value = members.value.filter((member) => member !== name);
}
</script>

<template>
  <ul class="w-full max-w-sm divide-y rounded-xl border">
    <li v-for="member in members" :key="member" class="flex items-center justify-between px-4 py-2">
      <span class="text-sm font-medium">{{ member }}</span>
      <UiAlertDialog>
        <UiAlertDialogTrigger as-child>
          <UiButton variant="destructive" size="sm">Remove</UiButton>
        </UiAlertDialogTrigger>
        <UiAlertDialogContent>
          <UiAlertDialogHeader>
            <UiAlertDialogTitle>Remove {{ member }}?</UiAlertDialogTitle>
            <UiAlertDialogDescription>
              They lose access to the workspace and all its projects. This cannot be
              undone.
            </UiAlertDialogDescription>
          </UiAlertDialogHeader>
          <UiAlertDialogFooter>
            <UiAlertDialogCancel>Keep member</UiAlertDialogCancel>
            <UiAlertDialogActionDanger @click="remove(member)">
              Remove member
            </UiAlertDialogActionDanger>
          </UiAlertDialogFooter>
        </UiAlertDialogContent>
      </UiAlertDialog>
    </li>
    <li v-if="!members.length" class="px-4 py-3 text-sm text-theme">No members left.</li>
  </ul>
</template>
