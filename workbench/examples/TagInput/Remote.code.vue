<script setup lang="ts">
import { ref, watch } from "vue";
import axios from "axios";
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

const reviewers = ref<string[]>([]);
const search = ref("");
const results = ref<string[]>([]);
const loading = ref(false);
let timer: ReturnType<typeof setTimeout> | undefined;
let controller: AbortController | undefined;

// Wait for a pause in typing, and let a newer search cancel the older one
watch(search, (term) => {
  clearTimeout(timer);
  controller?.abort();
  results.value = [];
  loading.value = !!term;
  if (!term) return;
  timer = setTimeout(async () => {
    controller = new AbortController();
    try {
      const { data } = await axios.get<string[]>("/api/members", { params: { search: term }, signal: controller.signal });
      results.value = data;
      loading.value = false;
    } catch (error) {
      if (!axios.isCancel(error)) loading.value = false;
    }
  }, 250);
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
