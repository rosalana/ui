<script setup lang="ts">
import { UiIcon, UiToggleGroup, UiToggleGroupItem } from "@rosalana/ui";

const variants = ["default", "secondary", "destructive", "outline", "ghost"] as const;
</script>

<template>
  <div class="flex flex-wrap items-center justify-center gap-8">
    <div class="flex flex-col items-center gap-4">
      <UiToggleGroup
        v-for="variant in variants"
        :key="variant"
        type="single"
        :variant="variant"
        default-value="week"
        joined
      >
        <UiToggleGroupItem value="day">Day</UiToggleGroupItem>
        <UiToggleGroupItem value="week">Week</UiToggleGroupItem>
        <UiToggleGroupItem value="month">Month</UiToggleGroupItem>
      </UiToggleGroup>
    </div>

    <UiToggleGroup
      type="multiple"
      size="icon"
      orientation="vertical"
      :default-value="['bold', 'italic']"
      joined
    >
      <UiToggleGroupItem value="bold" aria-label="Bold">
        <UiIcon name="lucide:bold" />
      </UiToggleGroupItem>
      <UiToggleGroupItem value="italic" aria-label="Italic">
        <UiIcon name="lucide:italic" />
      </UiToggleGroupItem>
      <UiToggleGroupItem value="underline" aria-label="Underline">
        <UiIcon name="lucide:underline" />
      </UiToggleGroupItem>
    </UiToggleGroup>
  </div>
</template>
