<script setup lang="ts">
import { UiHoverCard, UiHoverCardContent, UiHoverCardTrigger, UiIcon } from "@rosalana/ui";
</script>

<template>
  <p class="max-w-sm text-sm leading-relaxed">
    The final is played at
    <UiHoverCard>
      <UiHoverCardTrigger as-child>
        <a href="#" class="font-medium text-primary underline underline-offset-2" @click.prevent>Riverside Park</a>
      </UiHoverCardTrigger>
      <!-- No padding: the image runs to the card's edges -->
      <UiHoverCardContent class="p-0">
        <img src="https://picsum.photos/id/1043/576/288" alt="" class="aspect-[2/1] w-full object-cover" />
        <div class="p-4">
          <p class="font-semibold">Riverside Park</p>
          <p class="mt-1 text-xs text-theme">Two full-size grass pitches by the river, changing rooms and a café.</p>
          <p class="mt-3 flex items-center gap-1 text-xs text-theme">
            <UiIcon name="lucide:map-pin" class="size-3.5" /> Riverside 12, Prague
          </p>
        </div>
      </UiHoverCardContent>
    </UiHoverCard>
    on Saturday at 18:00. Parking is free for teams.
  </p>
</template>
