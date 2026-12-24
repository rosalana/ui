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

const ids = [1067, 1076, 1078, 1081, 1015, 1016, 1018, 1019, 1029, 1031, 1033, 1036, 1039, 1040, 1043];

const photos = ids.map((id, index) => ({
  src: `https://picsum.photos/id/${id}/960/640`,
  thumbnail: `https://picsum.photos/id/${id}/160/120`,
  alt: `Offsite photo ${index + 1}`,
}));
</script>

<template>
  <UiCarousel
    v-slot="{ modelValue, snapCount }"
    :item-count="photos.length"
    class="max-w-lg"
    aria-label="Company offsite"
  >
    <UiCarouselContent class="rounded-2xl">
      <UiCarouselItem v-for="photo in photos" :key="photo.src">
        <UiImage
          :src="photo.src"
          :alt="photo.alt"
          loading="lazy"
          class="aspect-3/2 rounded-2xl"
        />
      </UiCarouselItem>

      <template #overlay>
        <span class="absolute top-3 right-3 rounded-lg bg-background px-2 py-1 text-xs tabular-nums">
          {{ modelValue + 1 }} / {{ snapCount }}
        </span>
        <UiCarouselPrevious variant="default" size="icon" />
        <UiCarouselNext variant="default" size="icon" />
      </template>
    </UiCarouselContent>

    <UiCarouselIndicators v-slot="{ index, active }">
      <UiImage
        :src="photos[index]?.thumbnail"
        alt=""
        class="h-12 w-16 rounded-lg transition-opacity duration-200"
        :class="active ? 'ring-2 ring-primary' : 'opacity-60 hover:opacity-100'"
      />
    </UiCarouselIndicators>
  </UiCarousel>
</template>
