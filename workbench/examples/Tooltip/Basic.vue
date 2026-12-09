<script setup lang="ts">
import {
  UiButton,
  UiIcon,
  UiTooltip,
  UiTooltipContent,
  UiTooltipTrigger,
} from "@rosalana/ui";
</script>

<template>
  <div class="flex items-center gap-2">
    <UiTooltip>
      <UiTooltipTrigger as-child>
        <UiButton variant="outline" size="icon" aria-label="Share report">
          <UiIcon name="lucide:share-2" />
        </UiButton>
      </UiTooltipTrigger>
      <UiTooltipContent>Share report</UiTooltipContent>
    </UiTooltip>

    <UiTooltip :delay-duration="0">
      <UiTooltipTrigger as-child>
        <UiButton variant="outline" size="icon" aria-label="Print report">
          <UiIcon name="lucide:printer" />
        </UiButton>
      </UiTooltipTrigger>
      <UiTooltipContent side="bottom">Print report (no delay)</UiTooltipContent>
    </UiTooltip>

    <UiTooltip>
      <UiTooltipTrigger as-child>
        <UiButton variant="outline" size="icon" aria-label="Members">
          <UiIcon name="lucide:users" />
        </UiButton>
      </UiTooltipTrigger>
      <UiTooltipContent side="right">12 members have access</UiTooltipContent>
    </UiTooltip>
  </div>
</template>
