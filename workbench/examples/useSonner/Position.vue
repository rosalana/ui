<script setup lang="ts">
import { onBeforeUnmount, ref } from "vue";
import { UiToggleGroup, UiToggleGroupItem, useSonner, type SonnerPosition } from "@rosalana/ui";

const sonner = useSonner();

const positions: SonnerPosition[] = [
  "top-left",
  "top-center",
  "top-right",
  "bottom-left",
  "bottom-center",
  "bottom-right",
];
const active = ref<SonnerPosition>("bottom-right");

function move(value: unknown) {
  if (!value) return;
  const position = value as SonnerPosition;
  active.value = position;
  sonner.configure({ position });
  sonner.dismiss();
  sonner.success("Schedule published", { description: `Toasts now appear at ${position}.` });
}

// The toaster is shared by the whole app, so give it back as it was.
onBeforeUnmount(() => sonner.configure({ position: "bottom-right" }));
</script>

<template>
  <UiToggleGroup
    :model-value="active"
    type="single"
    variant="outline"
    size="sm"
    aria-label="Toast position"
    class="grid w-full max-w-sm grid-cols-3 gap-2"
    @update:model-value="move"
  >
    <UiToggleGroupItem v-for="position in positions" :key="position" :value="position">
      {{ position }}
    </UiToggleGroupItem>
  </UiToggleGroup>
</template>
