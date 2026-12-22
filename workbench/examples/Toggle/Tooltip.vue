<script setup lang="ts">
import { ref } from "vue";
import { UiIcon, UiToggle } from "@rosalana/ui";

const muted = ref(false);
</script>

<template>
  <UiToggle
    v-model="muted"
    variant="outline"
    size="icon"
    aria-label="Mute notifications"
    :tooltip="muted ? 'Notifications are muted' : 'Mute notifications'"
    :tooltip-variant="muted ? 'warning' : 'default'"
  >
    <UiIcon :name="muted ? 'lucide:bell-off' : 'lucide:bell'" />
  </UiToggle>
</template>
