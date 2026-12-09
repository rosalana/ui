<script setup lang="ts">
import { onMounted } from "vue";
import { UiIcon, UiToggleGroup, UiToggleGroupItem, useTheme } from "@rosalana/ui";

const theme = useTheme();

// Apply the stored appearance once the browser is there; the server has no document.
onMounted(() => theme.initializeTheme());

const modes = [
  { value: "light", label: "Light", icon: "lucide:sun" },
  { value: "dark", label: "Dark", icon: "lucide:moon" },
  { value: "system", label: "System", icon: "lucide:monitor" },
] as const;

function setMode(value: unknown) {
  if (value) theme.update(value as (typeof modes)[number]["value"]);
}
</script>

<template>
  <div class="flex w-full max-w-sm flex-col items-center gap-4">
    <UiToggleGroup
      :model-value="theme.get()"
      type="single"
      variant="outline"
      aria-label="Appearance"
      @update:model-value="setMode"
    >
      <UiToggleGroupItem v-for="mode in modes" :key="mode.value" :value="mode.value">
        <UiIcon :name="mode.icon" />
        {{ mode.label }}
      </UiToggleGroupItem>
    </UiToggleGroup>
    <p class="text-center text-sm text-theme">
      Appearance is <strong>{{ theme.get() }}</strong>, the page is currently
      {{ theme.isDark() ? "dark" : "light" }}.
    </p>
  </div>
</template>
