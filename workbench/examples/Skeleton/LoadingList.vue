<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from "vue";
import { UiAvatar, UiAvatarFallback, UiBadge, UiSkeleton } from "@rosalana/ui";

const members = [
  { name: "Anna Nováková", initials: "AN", role: "Owner", variant: "success" },
  { name: "Jan Dvořák", initials: "JD", role: "Admin", variant: "info" },
  { name: "Eva Králová", initials: "EK", role: "Member", variant: "outline" },
] as const;

const loading = ref(true);
let timer: ReturnType<typeof setTimeout> | undefined;

onMounted(() => {
  // Simulated request, in your app this is the loading state of your data
  timer = setTimeout(() => (loading.value = false), 2500);
});

onBeforeUnmount(() => clearTimeout(timer));
</script>

<template>
  <div class="w-full max-w-sm">
    <div v-if="loading" role="status" aria-label="Loading members" class="flex flex-col gap-4">
      <div v-for="i in 3" :key="i" class="flex items-center gap-3">
        <UiSkeleton class="size-10 rounded-full" />
        <UiSkeleton class="h-4 flex-1" />
        <UiSkeleton class="h-5 w-14 rounded-full" />
      </div>
    </div>
    <ul v-else class="flex flex-col gap-4">
      <li v-for="member in members" :key="member.name" class="flex items-center gap-3">
        <UiAvatar><UiAvatarFallback>{{ member.initials }}</UiAvatarFallback></UiAvatar>
        <span class="flex-1 text-sm font-medium">{{ member.name }}</span>
        <UiBadge :variant="member.variant" size="sm">{{ member.role }}</UiBadge>
      </li>
    </ul>
  </div>
</template>
