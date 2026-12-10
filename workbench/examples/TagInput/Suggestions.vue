<script setup lang="ts">
import { ref } from "vue";
import {
  UiLabel,
  UiTagInput,
  UiTagInputContent,
  UiTagInputEmpty,
  UiTagInputInput,
  UiTagInputItem,
  UiTagInputOption,
} from "@rosalana/ui";

const topics = ["Design", "Engineering", "Marketing", "Sales", "Support", "Finance"];
const roles = ["Owner", "Admin", "Editor", "Viewer", "Billing manager"];

const reportTopics = ref(["Design"]);
const memberRoles = ref(["Editor"]);
</script>

<template>
  <div class="grid w-full max-w-2xl gap-4 sm:grid-cols-2">
    <div class="flex flex-col gap-1.5">
      <UiLabel for="report-topics">Report topics</UiLabel>
      <!-- Suggestions only: anything else can be typed too -->
      <UiTagInput v-model="reportTopics">
        <UiTagInputItem v-for="topic in reportTopics" :key="topic" :value="topic" />
        <UiTagInputInput id="report-topics" placeholder="Pick or type…" />
        <UiTagInputContent>
          <UiTagInputOption v-for="topic in topics" :key="topic" :value="topic" />
          <UiTagInputEmpty>Press Enter to add a new topic.</UiTagInputEmpty>
        </UiTagInputContent>
      </UiTagInput>
    </div>
    <div class="flex flex-col gap-1.5">
      <UiLabel for="member-roles">Member roles</UiLabel>
      <!-- strict: only roles of the list, typing "admin" and Enter picks "Admin" -->
      <UiTagInput v-model="memberRoles" strict>
        <UiTagInputItem v-for="role in memberRoles" :key="role" :value="role" />
        <UiTagInputInput id="member-roles" placeholder="Pick a role…" />
        <UiTagInputContent>
          <UiTagInputOption v-for="role in roles" :key="role" :value="role" />
          <UiTagInputEmpty>No such role.</UiTagInputEmpty>
        </UiTagInputContent>
      </UiTagInput>
    </div>
  </div>
</template>
