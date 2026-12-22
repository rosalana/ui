<script setup lang="ts">
import { ref } from "vue";
import {
  UiDraggable,
  UiDraggableHandle,
  UiDraggableItem,
  UiInput,
  UiLabel,
  UiSwitch,
} from "@rosalana/ui";

const locked = ref(false);

const fields = ref([
  { id: 1, label: "Company name" },
  { id: 2, label: "Billing email" },
  { id: 3, label: "VAT number" },
]);
</script>

<template>
  <div class="flex w-full max-w-sm flex-col gap-4">
    <UiDraggable v-model="fields" :disabled="locked" class="flex flex-col gap-2">
      <UiDraggableItem
        v-for="field in fields"
        :key="field.id"
        :value="field"
        class="flex items-center gap-2 rounded-xl border bg-background p-2"
      >
        <UiDraggableHandle class="size-8" />
        <UiInput v-model="field.label" aria-label="Field label" class="flex-1" />
      </UiDraggableItem>
    </UiDraggable>

    <div class="flex items-center gap-2">
      <UiSwitch id="lock-order" v-model="locked" />
      <UiLabel for="lock-order">Lock the order</UiLabel>
    </div>
  </div>
</template>
