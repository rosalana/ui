<script setup lang="ts">
import {
  UiCard,
  UiCardContent,
  UiCardDescription,
  UiCardHeader,
  UiCardTitle,
  UiCarousel,
  UiCarouselContent,
  UiCarouselItem,
  UiCarouselNext,
  UiCarouselPrevious,
  UiProgress,
} from "@rosalana/ui";

const projects = [
  { name: "Website redesign", team: "Marketing", done: 72 },
  { name: "Billing migration", team: "Platform", done: 35 },
  { name: "Mobile app", team: "Product", done: 58 },
  { name: "Help center", team: "Support", done: 90 },
  { name: "Partner portal", team: "Sales", done: 15 },
  { name: "Quarterly report", team: "Finance", done: 44 },
  { name: "Onboarding emails", team: "Marketing", done: 80 },
];
</script>

<template>
  <UiCarousel slides-to-scroll="auto" class="max-w-3xl" aria-labelledby="recent-projects">
    <div class="flex items-center justify-between">
      <h3 id="recent-projects" class="font-semibold">Recent projects</h3>
      <div class="flex gap-2">
        <UiCarouselPrevious />
        <UiCarouselNext />
      </div>
    </div>
    <UiCarouselContent>
      <UiCarouselItem
        v-for="project in projects"
        :key="project.name"
        class="basis-4/5 sm:basis-1/2 lg:basis-1/3"
      >
        <UiCard>
          <UiCardHeader>
            <UiCardTitle>{{ project.name }}</UiCardTitle>
            <UiCardDescription>{{ project.team }}</UiCardDescription>
          </UiCardHeader>
          <UiCardContent class="flex items-center gap-3 text-sm">
            <UiProgress :model-value="project.done" />
            {{ project.done }}%
          </UiCardContent>
        </UiCard>
      </UiCarouselItem>
    </UiCarouselContent>
  </UiCarousel>
</template>
