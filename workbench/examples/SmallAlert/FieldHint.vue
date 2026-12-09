<script setup lang="ts">
import { computed, ref } from "vue";
import { UiInput, UiLabel, UiSmallAlert } from "@rosalana/ui";

const taken = ["acme", "northwind"];
const name = ref("Acme");
const isTaken = computed(() => taken.includes(name.value.trim().toLowerCase()));
</script>

<template>
  <div class="flex w-full max-w-sm flex-col gap-2">
    <UiLabel for="workspace-name">Workspace name</UiLabel>
    <UiInput id="workspace-name" v-model="name" placeholder="Your workspace name" />
    <UiSmallAlert v-if="isTaken" variant="destructive">
      A workspace called "{{ name }}" already exists.
    </UiSmallAlert>
    <UiSmallAlert v-else-if="name.trim()" variant="success">
      "{{ name }}" is available.
    </UiSmallAlert>
  </div>
</template>
