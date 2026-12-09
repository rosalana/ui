<script setup lang="ts">
import { ref } from "vue";
import { UiInput, UiLabel } from "@rosalana/ui";

const search = ref("Anna");
const password = ref("acme-studio-2026");
</script>

<template>
  <div class="grid w-full max-w-sm gap-5">
    <div class="grid gap-2">
      <UiLabel for="search-members">Search members</UiLabel>
      <UiInput id="search-members" v-model="search" icon="lucide:search" show-clear placeholder="Find a member" />
    </div>

    <div class="grid gap-2">
      <UiLabel for="account-password">Password</UiLabel>
      <UiInput id="account-password" v-model="password" type="password" password-toggle />
    </div>
  </div>
</template>
