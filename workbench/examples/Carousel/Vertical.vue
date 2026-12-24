<script setup lang="ts">
import {
  UiCarousel,
  UiCarouselContent,
  UiCarouselIndicators,
  UiCarouselItem,
} from "@rosalana/ui";

const notes = [
  { version: "4.2", date: "12 May", text: "Reports can be scheduled and sent by email." },
  { version: "4.1", date: "28 April", text: "Project boards remember their filters." },
  { version: "4.0", date: "2 April", text: "A new sidebar with pinned projects." },
  { version: "3.9", date: "15 March", text: "Invoices are available as PDF files." },
  { version: "3.8", date: "1 March", text: "Members can have more than one role." },
];
</script>

<template>
  <UiCarousel
    orientation="vertical"
    wheel
    :gap="12"
    :item-count="notes.length"
    class="max-w-md"
    aria-label="Release notes"
  >
    <UiCarouselContent class="h-56 rounded-2xl">
      <UiCarouselItem v-for="note in notes" :key="note.version" class="basis-1/2">
        <article class="flex h-full flex-col justify-center rounded-2xl border bg-background px-5">
          <p class="text-xs text-theme">{{ note.date }}</p>
          <h3 class="font-semibold">Version {{ note.version }}</h3>
          <p class="text-sm text-theme">{{ note.text }}</p>
        </article>
      </UiCarouselItem>
    </UiCarouselContent>
    <UiCarouselIndicators />
  </UiCarousel>
</template>
