<script setup lang="ts">
import {
  UiAvatar,
  UiAvatarFallback,
  UiAvatarImage,
  UiHoverCard,
  UiHoverCardContent,
  UiHoverCardTrigger,
  UiIcon,
} from "@rosalana/ui";
</script>

<template>
  <div class="flex w-full max-w-sm gap-3">
    <UiAvatar size="sm">
      <UiAvatarImage src="https://i.pravatar.cc/80?img=12" alt="Tom Novák" />
      <UiAvatarFallback name="Tom Novák" />
    </UiAvatar>
    <div class="text-sm">
      <p><span class="font-medium">Tom Novák</span> <span class="text-xs text-theme">· 2 min ago</span></p>
      <p class="mt-1">
        The report is out! Thanks to
        <UiHoverCard>
          <UiHoverCardTrigger as-child>
            <a href="#" class="font-medium text-primary hover:underline" @click.prevent>@marta</a>
          </UiHoverCardTrigger>
          <UiHoverCardContent>
            <div class="flex items-center gap-3">
              <UiAvatar>
                <UiAvatarImage src="https://i.pravatar.cc/80?img=47" alt="Marta Kovářová" />
                <UiAvatarFallback name="Marta Kovářová" />
              </UiAvatar>
              <div>
                <p class="font-semibold leading-tight">Marta Kovářová</p>
                <p class="text-xs text-theme">@marta</p>
              </div>
            </div>
            <p class="mt-3 text-sm">Head of finance. Owns the monthly reports and the billing.</p>
            <p class="mt-3 flex items-center gap-1.5 text-xs text-theme">
              <UiIcon name="lucide:calendar" class="size-3.5" /> Joined March 2024
            </p>
          </UiHoverCardContent>
        </UiHoverCard>
        for pulling the numbers together so quickly.
      </p>
    </div>
  </div>
</template>
