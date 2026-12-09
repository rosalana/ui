<script setup lang="ts">
import {
  UiAvatar,
  UiAvatarFallback,
  UiAvatarImage,
  UiButton,
  UiHoverCard,
  UiHoverCardContent,
  UiHoverCardTrigger,
  UiIcon,
  useSonner,
} from "@rosalana/ui";

const sonner = useSonner();

const members = [
  { name: "Marta Kovářová", role: "Design lead", location: "Prague", photo: "https://i.pravatar.cc/80?img=47", online: true },
  { name: "Tom Novák", role: "Product designer", location: "Brno", photo: "https://i.pravatar.cc/80?img=12", online: true },
  { name: "Eva Dvořák", role: "UX researcher", location: "Remote", photo: null, online: false },
  { name: "Jan Svoboda", role: "Illustrator", location: "Prague", photo: "https://i.pravatar.cc/80?img=59", online: false },
];
</script>

<template>
  <div class="flex flex-col items-center gap-3">
    <!-- Once one card is open, the next opens at once: sweep across the row -->
    <div class="flex -space-x-2">
      <UiHoverCard v-for="member in members" :key="member.name">
        <UiHoverCardTrigger as-child>
          <button class="rounded-full ring-2 ring-background transition-transform duration-200 hover:z-10 hover:-translate-y-1">
            <UiAvatar>
              <UiAvatarImage v-if="member.photo" :src="member.photo" :alt="member.name" />
              <UiAvatarFallback :name="member.name" />
            </UiAvatar>
          </button>
        </UiHoverCardTrigger>
        <UiHoverCardContent class="w-64">
          <div class="flex items-center gap-3">
            <div class="relative">
              <UiAvatar>
                <UiAvatarImage v-if="member.photo" :src="member.photo" :alt="member.name" />
                <UiAvatarFallback :name="member.name" />
              </UiAvatar>
              <span
                class="absolute bottom-0 right-0 size-3 rounded-full ring-2 ring-background"
                :class="member.online ? 'bg-success' : 'bg-theme'"
              />
            </div>
            <div>
              <p class="font-semibold leading-tight">{{ member.name }}</p>
              <p class="text-xs text-theme">{{ member.role }} · {{ member.location }}</p>
            </div>
          </div>
          <UiButton size="sm" class="w-full mt-4" variant="outline" @click="sonner.default(`Message to ${member.name}`)">
            <UiIcon name="lucide:message-circle" />
            Message
          </UiButton>
        </UiHoverCardContent>
      </UiHoverCard>
    </div>
    <p class="text-xs text-theme">Design team · {{ members.length }} members · {{ members.filter((m) => m.online).length }} online</p>
  </div>
</template>
