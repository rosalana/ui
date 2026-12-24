<script setup lang="ts">
import {
  UiCarousel,
  UiCarouselContent,
  UiCarouselIndicators,
  UiCarouselItem,
  UiCarouselToggle,
  UiImage,
} from "@rosalana/ui";

const slides = [
  { image: 1015, title: "Plan the quarter together" },
  { image: 1016, title: "See where every project stands" },
  { image: 1018, title: "Share reports with one link" },
  { image: 1019, title: "Invite the whole company" },
];
</script>

<template>
  <UiCarousel
    loop
    :autoplay="{ delay: 5000, stopOnInteraction: false }"
    :item-count="slides.length"
    class="max-w-xl"
    aria-label="What you can do"
  >
    <UiCarouselContent class="rounded-2xl">
      <UiCarouselItem v-for="slide in slides" :key="slide.title">
        <figure class="relative overflow-hidden rounded-2xl">
          <UiImage
            :src="`https://picsum.photos/id/${slide.image}/1200/675`"
            alt=""
            class="aspect-video"
          />
          <figcaption
            class="absolute top-3 left-3 rounded-lg bg-background px-3 py-1.5 text-sm font-medium"
          >
            {{ slide.title }}
          </figcaption>
        </figure>
      </UiCarouselItem>

      <template #overlay>
        <UiCarouselIndicators />
        <UiCarouselToggle />
      </template>
    </UiCarouselContent>
  </UiCarousel>
</template>
