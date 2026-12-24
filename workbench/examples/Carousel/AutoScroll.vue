<script setup lang="ts">
import { UiCarousel, UiCarouselContent, UiCarouselItem, UiIcon } from "@rosalana/ui";

const integrations = [
  { name: "GitHub", icon: "simple-icons:github" },
  { name: "Figma", icon: "simple-icons:figma" },
  { name: "Notion", icon: "simple-icons:notion" },
  { name: "Stripe", icon: "simple-icons:stripe" },
  { name: "Linear", icon: "simple-icons:linear" },
  { name: "Dropbox", icon: "simple-icons:dropbox" },
  { name: "Zapier", icon: "simple-icons:zapier" },
  { name: "GitLab", icon: "simple-icons:gitlab" },
];
</script>

<template>
  <UiCarousel
    loop
    :auto-scroll="{ speed: 40, stopOnInteraction: false }"
    class="max-w-2xl"
    aria-label="Integrations"
  >
    <UiCarouselContent>
      <UiCarouselItem v-for="item in integrations" :key="item.name" class="basis-44">
        <div class="flex items-center gap-3 rounded-xl border bg-background p-4 font-medium">
          <UiIcon :name="item.icon" class="size-5" />
          {{ item.name }}
        </div>
      </UiCarouselItem>
    </UiCarouselContent>
  </UiCarousel>
</template>
