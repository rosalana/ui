<script setup lang="ts">
import { ref } from "vue";
import {
  UiCarousel,
  UiCarouselContent,
  UiCarouselItem,
  UiIcon,
  UiLabel,
  UiSwitch,
} from "@rosalana/ui";

const disabled = ref(false);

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
  <div class="grid w-full max-w-2xl gap-6">
    <UiCarousel
      loop
      :disabled="disabled"
      :auto-scroll="{ speed: 40, stopOnInteraction: false }"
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

    <div class="flex items-center justify-center gap-2">
      <UiSwitch id="carousel-disabled" v-model="disabled" />
      <UiLabel for="carousel-disabled">Disabled</UiLabel>
    </div>
  </div>
</template>
