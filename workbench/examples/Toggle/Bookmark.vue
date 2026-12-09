<script setup lang="ts">
import { ref } from "vue";
import { UiIcon, UiToggle } from "@rosalana/ui";

const watching = ref(false);
</script>

<template>
  <div class="flex w-full max-w-sm items-center justify-between gap-4 rounded-2xl border p-4">
    <div>
      <p class="font-medium">Website redesign</p>
      <p class="text-sm text-theme">
        {{ watching ? "You get notified about every update." : "Watch the project to follow it." }}
      </p>
    </div>
    <UiToggle
      v-model="watching"
      variant="outline"
      size="icon"
      :aria-label="watching ? 'Stop watching' : 'Watch project'"
    >
      <UiIcon :name="watching ? 'lucide:bell-ring' : 'lucide:bell'" />
    </UiToggle>
  </div>
</template>
