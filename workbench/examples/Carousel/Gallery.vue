<script setup lang="ts">
import { ref } from "vue";
import {
  UiCarousel,
  UiCarouselContent,
  UiCarouselDialog,
  UiCarouselIndicators,
  UiCarouselItem,
  UiCarouselNext,
  UiCarouselPrevious,
  UiImage,
  UiToggle,
  UiToggleGroup,
  UiToggleGroupItem,
} from "@rosalana/ui";

// As the users uploaded them, each in its own shape.
const photos = [
  { id: 1015, title: "Arrival", width: 1500, height: 1000 },
  { id: 1016, title: "First walk", width: 1000, height: 1000 },
  { id: 1018, title: "Morning view", width: 1500, height: 1000 },
  { id: 1019, title: "By the water", width: 800, height: 1200 },
  { id: 1029, title: "City break", width: 1500, height: 1000 },
  { id: 1031, title: "Workshop venue", width: 1600, height: 900 },
  { id: 1033, title: "Way back", width: 1500, height: 1000 },
  { id: 1036, title: "Winter edition", width: 1000, height: 1000 },
  { id: 1039, title: "Waterfall trip", width: 1500, height: 1000 },
  { id: 1040, title: "The castle", width: 900, height: 1200 },
  { id: 1043, title: "Evening", width: 1500, height: 1000 },
  { id: 1044, title: "Last day", width: 2100, height: 900 },
];

const src = (id: number, width: number, height: number) =>
  `https://picsum.photos/id/${id}/${width}/${height}`;

const sizes = ["sm", "default", "lg", "full"] as const;
const size = ref<(typeof sizes)[number]>("default");

// All the photos in one shape, cropped to it, instead of each in its own.
const fixedRatio = ref(false);

const open = ref(false);
const current = ref(0);

function show(index: number) {
  current.value = index;
  open.value = true;
}
</script>

<template>
  <div class="grid w-full max-w-2xl grid-cols-3 gap-3 sm:grid-cols-4">
    <div class="col-span-full flex flex-wrap items-center justify-center gap-3">
      <UiToggleGroup
        :model-value="size"
        type="single"
        variant="secondary"
        size="sm"
        joined
        aria-label="Size of the gallery"
        @update:model-value="(value) => value && (size = value as typeof size)"
      >
        <UiToggleGroupItem v-for="option in sizes" :key="option" :value="option">
          {{ option }}
        </UiToggleGroupItem>
      </UiToggleGroup>
      <UiToggle v-model="fixedRatio" variant="secondary" size="sm">Fixed ratio</UiToggle>
    </div>

    <button
      v-for="(photo, index) in photos"
      :key="photo.id"
      type="button"
      class="cursor-pointer rounded-xl outline-none transition duration-200 hover:brightness-105 focus-visible:ring-2 focus-visible:ring-ring/30 active:scale-[0.97]"
      @click="show(index)"
    >
      <UiImage
        :src="src(photo.id, 320, 320)"
        :alt="photo.title"
        loading="lazy"
        class="aspect-square rounded-xl"
      />
    </button>
  </div>

  <UiCarouselDialog v-model:open="open" :size="size" :ratio="fixedRatio ? 3 / 2 : undefined" title="Company offsite">
    <UiCarousel v-model="current" :item-count="photos.length" aria-label="Photos">
      <UiCarouselContent>
        <UiCarouselItem v-for="photo in photos" :key="photo.id">
          <UiImage
            :src="src(photo.id, photo.width, photo.height)"
            :alt="photo.title"
            class="rounded-xl"
          />
        </UiCarouselItem>

        <template #overlay>
          <UiCarouselPrevious size="icon" />
          <UiCarouselNext size="icon" />
          <p
            class="absolute bottom-3 left-1/2 max-w-[80%] -translate-x-1/2 truncate rounded-lg bg-background px-3 py-1.5 text-sm"
          >
            {{ photos[current]?.title }}
            <span class="text-theme tabular-nums">{{ current + 1 }} / {{ photos.length }}</span>
          </p>
        </template>
      </UiCarouselContent>

      <UiCarouselIndicators v-slot="{ index, active }">
        <UiImage
          :src="src(photos[index]!.id, 160, 120)"
          alt=""
          class="h-12 w-16 rounded-lg transition duration-200"
          :class="active ? 'ring-2 ring-primary' : 'brightness-75 hover:brightness-100'"
        />
      </UiCarouselIndicators>
    </UiCarousel>
  </UiCarouselDialog>
</template>
