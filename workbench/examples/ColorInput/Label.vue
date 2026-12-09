<script setup lang="ts">
import { computed, ref } from "vue";
import { UiButton, UiColorInput, UiInput, UiLabel, useSonner } from "@rosalana/ui";

const colors = ["slate", "red", "orange", "amber", "green", "teal", "blue", "purple"];

const sonner = useSonner();

const name = ref("Marketing");
const color = ref<string | null>("#2b7fff");

const ready = computed(() => name.value.trim() !== "" && !!color.value);

function createLabel() {
  sonner.success(`Label ${name.value.trim()} created`);
}
</script>

<template>
  <form
    class="flex w-full max-w-sm flex-col gap-4 rounded-2xl border border-border p-4"
    @submit.prevent="createLabel"
  >
    <div class="flex flex-col gap-1.5">
      <UiLabel for="label-name">Name</UiLabel>
      <UiInput id="label-name" v-model="name" />
    </div>
    <div class="flex flex-col gap-1.5">
      <UiLabel for="label-color-pick">Color</UiLabel>
      <UiColorInput
        id="label-color-pick"
        v-model="color"
        :presets="colors"
        :spectrum="false"
        :manual="false"
      />
    </div>
    <div class="flex items-center justify-between gap-3">
      <span
        class="truncate rounded-full px-2.5 py-0.5 text-xs font-medium text-white transition-colors"
        :class="!color && 'bg-muted text-theme'"
        :style="{ backgroundColor: color ?? undefined }"
      >
        {{ name || "Label" }}
      </span>
      <UiButton type="submit" :disabled="!ready">Create label</UiButton>
    </div>
  </form>
</template>
