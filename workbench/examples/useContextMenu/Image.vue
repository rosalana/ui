<script setup lang="ts">
import { ref, useTemplateRef } from "vue";
import { UiBadge, useContextMenu } from "@rosalana/ui";

const photo = "https://picsum.photos/id/1043/640/360";

const flipX = ref(false);
const flipY = ref(false);
const featured = ref(false);
const deleted = ref(false);

const image = useTemplateRef("image");
const placeholder = useTemplateRef("placeholder");

useContextMenu(image, () => [
  { label: "Mirror horizontally", icon: "lucide:flip-horizontal-2", checked: flipX.value, preserve: true, onClick: () => (flipX.value = !flipX.value) },
  { label: "Mirror vertically", icon: "lucide:flip-vertical-2", checked: flipY.value, preserve: true, onClick: () => (flipY.value = !flipY.value) },
  { divider: true },
  { label: "Featured", icon: "lucide:star", checked: featured.value, onClick: () => (featured.value = !featured.value) },
  { divider: true },
  { label: "Delete photo", icon: "lucide:trash-2", danger: true, onClick: () => (deleted.value = true) },
]);

// The empty spot gets its own menu
useContextMenu(placeholder, [
  { label: "Restore photo", icon: "lucide:undo-2", onClick: () => (deleted.value = false) },
]);
</script>

<template>
  <div class="relative flex aspect-video w-full max-w-sm items-center justify-center overflow-hidden rounded-2xl">
    <img
      v-if="!deleted"
      ref="image"
      :src="photo"
      alt="Photo"
      class="size-full rounded-2xl object-cover transition-transform duration-300"
      :style="{ transform: `scale(${flipX ? -1 : 1}, ${flipY ? -1 : 1})` }"
    />
    <div
      v-else
      ref="placeholder"
      class="flex size-full items-center justify-center rounded-2xl border border-dashed border-border text-sm text-theme"
    >
      Photo deleted
    </div>
    <UiBadge v-if="featured && !deleted" class="pointer-events-none absolute left-3 top-3">Featured</UiBadge>
  </div>
</template>
