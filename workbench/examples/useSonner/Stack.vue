<script setup lang="ts">
import { onBeforeUnmount, ref, watch } from "vue";
import { UiButton, UiLabel, UiSwitch, UiToggleGroup, UiToggleGroupItem, useSonner } from "@rosalana/ui";

const sonner = useSonner();

const expand = ref(false);
const visible = ref(3);

watch(expand, (value) => sonner.configure({ expand: value }));
watch(visible, (value) => sonner.configure({ visible: value }));

const notifications = [
  "Anna commented on Roadmap",
  "Jan shared Q3 report with you",
  "Invoice #1042 was paid",
  "Eva joined the Design workspace",
  "Petr assigned you a task",
];

function notify() {
  notifications.forEach((text, index) =>
    setTimeout(() => sonner.default(text, { duration: 8000 }), index * 250),
  );
}

onBeforeUnmount(() => sonner.configure({ expand: false, visible: 3 }));
</script>

<template>
  <div class="flex w-full max-w-sm flex-col gap-4">
    <div class="flex items-center justify-between gap-4">
      <UiLabel for="stack-expand">Keep the stack expanded</UiLabel>
      <UiSwitch id="stack-expand" v-model="expand" />
    </div>
    <div class="flex items-center justify-between gap-4">
      <UiLabel>Visible toasts</UiLabel>
      <UiToggleGroup
        :model-value="String(visible)"
        type="single"
        variant="outline"
        size="sm"
        aria-label="Visible toasts"
        @update:model-value="(value) => value && (visible = Number(value))"
      >
        <UiToggleGroupItem
          v-for="count in [1, 3, 5]"
          :key="count"
          :value="String(count)"
          :aria-label="`Show ${count} toasts at most`"
        >
          {{ count }}
        </UiToggleGroupItem>
      </UiToggleGroup>
    </div>
    <UiButton @click="notify">Show new notifications</UiButton>
  </div>
</template>
