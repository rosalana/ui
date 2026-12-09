<script setup lang="ts">
import { UiScrollArea, UiSeparator } from "@rosalana/ui";

const members = [
  "Anna Nováková", "Jan Dvořák", "Eva Králová", "Petr Svoboda", "Marta Kovářová", "Tom Novák",
  "Lucie Horáková", "Karel Černý", "Jana Veselá", "Ondřej Marek", "Tereza Pokorná", "David Kučera",
];
</script>

<template>
  <UiScrollArea class="h-56 w-64 rounded-xl border">
    <div class="p-4">
      <h4 class="mb-3 text-sm font-semibold">Workspace members</h4>
      <template v-for="(member, index) in members" :key="member">
        <div class="text-sm">{{ member }}</div>
        <UiSeparator v-if="index < members.length - 1" class="my-2" />
      </template>
    </div>
  </UiScrollArea>
</template>
