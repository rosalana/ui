<script setup lang="ts">
import { UiAvatar, UiAvatarFallback, UiButton, UiChip, UiIcon } from "@rosalana/ui";

const positions = ["top-right", "bottom-right", "top-left", "bottom-left"] as const;
</script>

<template>
  <div class="grid gap-8">
    <!-- On the corner of a box -->
    <div class="flex items-center justify-center gap-8">
      <UiChip v-for="position in positions" :key="position" :position="position" color="rose">
        <UiButton variant="outline" size="icon" class="size-12" aria-label="Inbox, new messages">
          <UiIcon name="lucide:inbox" />
        </UiButton>
      </UiChip>
    </div>
    <!-- On the edge of a circle -->
    <div class="flex items-center justify-center gap-8">
      <UiChip v-for="position in positions" :key="position" :position="position" inset color="emerald">
        <UiAvatar size="lg"><UiAvatarFallback>MK</UiAvatarFallback></UiAvatar>
      </UiChip>
    </div>
  </div>
</template>
