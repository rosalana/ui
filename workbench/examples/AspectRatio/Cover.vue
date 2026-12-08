<script setup lang="ts">
import { UiAspectRatio, UiAvatar, UiAvatarFallback, UiBadge } from "@rosalana/ui";
</script>

<template>
  <article class="w-full max-w-sm overflow-hidden rounded-2xl border bg-background">
    <UiAspectRatio :ratio="16 / 9" class="bg-muted">
      <img
        src="https://picsum.photos/id/180/1200/675"
        alt="A laptop showing the dashboard next to an open notebook"
        class="size-full object-cover"
      />
    </UiAspectRatio>
    <div class="space-y-2 p-4">
      <UiBadge variant="info" size="sm">Product update</UiBadge>
      <h3 class="font-semibold">A faster dashboard for every workspace</h3>
      <div class="flex items-center gap-2 text-sm text-theme">
        <UiAvatar size="sm">
          <UiAvatarFallback name="Jana Nováková" />
        </UiAvatar>
        Jana Nováková · 4 min read
      </div>
    </div>
  </article>
</template>
