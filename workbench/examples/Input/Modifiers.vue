<script setup lang="ts">
import { ref, watch } from "vue";
import { UiInput, UiLabel } from "@rosalana/ui";

const nickname = ref("");
const seats = ref<number | string>(12);
const query = ref("");
const results = ref<string[]>([]);

const projects = ["Website redesign", "Mobile app", "Billing migration", "Help center"];

// Runs once typing pauses, thanks to .debounce.
watch(query, (value) => {
  results.value = value ? projects.filter((p) => p.toLowerCase().includes(value.toLowerCase())) : [];
});
</script>

<template>
  <div class="grid w-full max-w-sm gap-5">
    <div class="grid gap-2">
      <UiLabel for="nickname">Nickname (.trim)</UiLabel>
      <UiInput id="nickname" v-model.trim="nickname" placeholder="Leading spaces are dropped" />
    </div>

    <div class="grid gap-2">
      <UiLabel for="seats">Seats (.number)</UiLabel>
      <UiInput id="seats" v-model.number="seats" type="number" min="1" max="30" />
      <p class="text-sm text-theme">Model type: {{ typeof seats }}</p>
    </div>

    <div class="grid gap-2">
      <UiLabel for="project-search">Find a project (.debounce)</UiLabel>
      <UiInput id="project-search" v-model.debounce="query" icon="lucide:search" placeholder="Type a project name" />
      <p class="text-sm text-theme">{{ results.length ? results.join(", ") : "No search yet" }}</p>
    </div>
  </div>
</template>
