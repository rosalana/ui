<script setup lang="ts">
import {
  UiCarousel,
  UiCarouselContent,
  UiCarouselIndicators,
  UiCarouselItem,
} from "@rosalana/ui";

const pages = [
  "Summary", "Goals", "Revenue", "Costs", "Customers", "Support", "Product", "Marketing",
  "Hiring", "Security", "Risks", "Plan", "Budget", "Timeline", "Appendix",
];
</script>

<template>
  <UiCarousel :item-count="pages.length" class="max-w-sm" aria-label="Quarterly report">
    <UiCarouselContent class="rounded-2xl">
      <UiCarouselItem v-for="(page, index) in pages" :key="page">
        <article class="flex aspect-4/3 flex-col justify-between rounded-2xl border bg-background p-6">
          <h3 class="text-lg font-semibold">{{ page }}</h3>
          <p class="text-sm text-theme">Quarterly report, page {{ index + 1 }}</p>
        </article>
      </UiCarouselItem>
    </UiCarouselContent>
    <UiCarouselIndicators v-slot="{ index, active }">
      <span
        class="grid size-8 place-items-center rounded-lg text-sm tabular-nums transition-colors"
        :class="active ? 'bg-primary text-primary-foreground' : 'text-theme hover:bg-muted'"
      >
        {{ index + 1 }}
      </span>
    </UiCarouselIndicators>
  </UiCarousel>
</template>
