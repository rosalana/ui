<script setup lang="ts">
import { ref, watch } from "vue";
import {
  UiLabel,
  UiTagInput,
  UiTagInputContent,
  UiTagInputEmpty,
  UiTagInputInput,
  UiTagInputItem,
  UiTagInputLoading,
  UiTagInputOption,
} from "@rosalana/ui";

const members = ["Anna Nováková", "Jan Svoboda", "Petr Dvořák", "Eva Černá", "Tomáš Procházka", "Anežka Králová"];

const reviewers = ref<string[]>([]);
const search = ref("");
const results = ref<string[]>([]);
const loading = ref(false);
let timer: ReturnType<typeof setTimeout> | undefined;

// A timeout simulates the request: the app code calls the backend
watch(search, (term) => {
  clearTimeout(timer);
  results.value = [];
  loading.value = !!term;
  if (!term) return;
  timer = setTimeout(() => {
    results.value = members.filter((member) => member.toLowerCase().includes(term.toLowerCase()));
    loading.value = false;
  }, 600);
});
</script>

<template>
  <div class="flex w-full max-w-sm flex-col gap-1.5">
    <UiLabel for="reviewers">Reviewers</UiLabel>
    <UiTagInput v-model="reviewers" v-model:search="search" :filter="false" :loading="loading" strict>
      <UiTagInputItem v-for="reviewer in reviewers" :key="reviewer" :value="reviewer" />
      <UiTagInputInput id="reviewers" placeholder="Search members…" />
      <UiTagInputContent>
        <UiTagInputLoading />
        <UiTagInputOption v-for="member in results" :key="member" :value="member" />
        <UiTagInputEmpty>No members found.</UiTagInputEmpty>
      </UiTagInputContent>
    </UiTagInput>
  </div>
</template>
