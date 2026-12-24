<script setup lang="ts">
import { ref } from "vue";
import {
  UiButton,
  UiCarousel,
  UiCarouselContent,
  UiCarouselIndicators,
  UiCarouselItem,
  UiIcon,
} from "@rosalana/ui";

const step = ref(0);

const steps = [
  {
    icon: "lucide:building-2",
    title: "Name your workspace",
    text: "Everything your team does lives in one workspace.",
    points: [],
  },
  {
    icon: "lucide:users",
    title: "Bring your team",
    text: "Members get access as soon as they accept the invite.",
    points: ["Owners manage billing", "Editors work on projects", "Viewers only read reports"],
  },
  {
    icon: "lucide:rocket",
    title: "Start the first project",
    text: "Pick a template or begin with an empty board.",
    points: ["Import tasks from a CSV file"],
  },
];
</script>

<template>
  <UiCarousel
    v-model="step"
    v-slot="{ canScrollPrev, canScrollNext, scrollPrev, scrollNext }"
    fade
    auto-height
    :item-count="steps.length"
    class="max-w-sm rounded-2xl border bg-background p-6"
    aria-label="Getting started"
  >
    <UiCarouselContent>
      <UiCarouselItem v-for="item in steps" :key="item.title">
        <UiIcon :name="item.icon" class="size-8 text-primary" />
        <h3 class="mt-3 font-semibold">{{ item.title }}</h3>
        <p class="text-sm text-theme">{{ item.text }}</p>
        <ul v-if="item.points.length" class="mt-3 space-y-2 text-sm">
          <li v-for="point in item.points" :key="point" class="flex items-center gap-2">
            <UiIcon name="lucide:check" class="size-4 text-success" />
            {{ point }}
          </li>
        </ul>
      </UiCarouselItem>
    </UiCarouselContent>
    <div class="flex items-center justify-between">
      <UiButton variant="ghost" size="sm" :disabled="!canScrollPrev" @click="scrollPrev">
        Back
      </UiButton>
      <UiCarouselIndicators />
      <UiButton v-if="canScrollNext" size="sm" @click="scrollNext">Next</UiButton>
      <UiButton v-else size="sm" @click="step = 0">Start over</UiButton>
    </div>
  </UiCarousel>
</template>
