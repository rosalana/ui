<script setup lang="ts">
import {
  UiCarousel,
  UiCarouselContent,
  UiCarouselIndicators,
  UiCarouselItem,
  UiCarouselNext,
  UiCarouselPrevious,
  UiImage,
} from "@rosalana/ui";

const updates = [
  { image: 180, title: "A faster dashboard", text: "Reports now open in under a second." },
  { image: 20, title: "Shared notes", text: "Write meeting notes together with your team." },
  { image: 48, title: "New desktop app", text: "Your workspace, one shortcut away." },
  { image: 119, title: "Offline mode", text: "Keep working on the train, we sync it later." },
];
</script>

<template>
  <UiCarousel :item-count="updates.length" class="max-w-lg" aria-label="Product updates">
    <UiCarouselContent class="rounded-2xl">
      <UiCarouselItem v-for="update in updates" :key="update.title">
        <article class="overflow-hidden rounded-2xl border bg-background">
          <UiImage
            :src="`https://picsum.photos/id/${update.image}/960/540`"
            alt=""
            class="aspect-video"
          />
          <div class="p-4">
            <h3 class="font-semibold">{{ update.title }}</h3>
            <p class="text-sm text-theme">{{ update.text }}</p>
          </div>
        </article>
      </UiCarouselItem>

      <template #overlay>
        <UiCarouselPrevious />
        <UiCarouselNext />
      </template>
    </UiCarouselContent>
    <UiCarouselIndicators />
  </UiCarousel>
</template>
