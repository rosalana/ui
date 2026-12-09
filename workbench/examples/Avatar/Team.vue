<script setup lang="ts">
import { UiAvatar, UiAvatarFallback, UiAvatarImage } from "@rosalana/ui";
import { plural } from "@rosalana/ui/helpers";

const members = [
  { name: "Ada Lovelace", photo: "https://i.pravatar.cc/80?img=47" },
  { name: "Grace Hopper", photo: "https://i.pravatar.cc/80?img=32" },
  { name: "Alan Turing", photo: "https://i.pravatar.cc/80?img=12" },
  { name: "Katherine Johnson", photo: null },
];
</script>

<template>
  <div class="flex flex-col items-center gap-3">
    <div class="flex -space-x-3">
      <UiAvatar v-for="member in members" :key="member.name" class="ring-2 ring-background">
        <UiAvatarImage v-if="member.photo" :src="member.photo" :alt="member.name" />
        <UiAvatarFallback :name="member.name" />
      </UiAvatar>
    </div>
    <p class="text-sm text-theme">
      Design team, {{ members.length }} {{ plural(members.length, { one: "member", other: "members" }) }}
    </p>
  </div>
</template>
