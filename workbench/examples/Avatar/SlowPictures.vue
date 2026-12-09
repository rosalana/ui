<script setup lang="ts">
import { onMounted, reactive } from "vue";
import { UiAvatar, UiAvatarFallback, UiAvatarImage, UiAvatarLoading } from "@rosalana/ui";

const members = [
  { id: 1, name: "Ada Lovelace", role: "Owner", avatar_url: "https://i.pravatar.cc/80?img=47", delay: 700 },
  { id: 2, name: "Grace Hopper", role: "Admin", avatar_url: "https://i.pravatar.cc/80?img=32", delay: 1600 },
  { id: 3, name: "Alan Turing", role: "Member", avatar_url: "/missing/alan.png", delay: 2300 },
  { id: 4, name: "Katherine Johnson", role: "Member", avatar_url: "https://i.pravatar.cc/80?img=45", delay: 1100 },
  { id: 5, name: "Margaret Hamilton", role: "Guest", avatar_url: null, delay: 0 },
];

// Stands in for a slow connection: each picture takes a while to arrive.
// In the app the image loads by itself, UiAvatarLoading needs no prop (see the code).
const arriving = reactive(new Set(members.filter((m) => m.avatar_url).map((m) => m.id)));
onMounted(() => {
  for (const member of members) setTimeout(() => arriving.delete(member.id), member.delay);
});
</script>

<template>
  <ul class="w-full max-w-sm divide-y divide-border rounded-2xl border border-border bg-background">
    <li v-for="member in members" :key="member.id" class="flex items-center gap-3 px-4 py-3">
      <UiAvatar>
        <UiAvatarImage v-if="member.avatar_url" :src="member.avatar_url" :alt="member.name" />
        <UiAvatarFallback :name="member.name" />
        <UiAvatarLoading :loading="arriving.has(member.id) || undefined" />
      </UiAvatar>
      <div class="min-w-0 flex-1">
        <p class="truncate text-sm font-medium">{{ member.name }}</p>
        <p class="text-xs text-theme">{{ member.role }}</p>
      </div>
    </li>
  </ul>
</template>
