<script setup lang="ts">
import { onBeforeUnmount, ref } from "vue";
import { UiButton, UiInput, UiToggleGroup, UiToggleGroupItem, useLocale } from "@rosalana/ui";
import { plural } from "@rosalana/ui/helpers";

const { locale, language, t, set } = useLocale();

const original = locale.value;
const members = ref(3);

// Texts that are not in the catalog depend on the app locale too.
const team = () =>
  `${members.value} ${plural(members.value, {
    one: language.value === "cs" ? "člen" : "member",
    few: "členové",
    other: language.value === "cs" ? "členů" : "members",
  })}`;

function switchTo(value: unknown) {
  if (value) set(value === "cs" ? "cs_CZ" : "en");
}

function add() {
  members.value++;
}

onBeforeUnmount(() => set(original));
</script>

<template>
  <div class="flex w-full max-w-sm flex-col gap-4">
    <UiToggleGroup
      :model-value="language"
      type="single"
      variant="outline"
      size="sm"
      class="self-start"
      @update:model-value="switchTo"
    >
      <UiToggleGroupItem value="en">English</UiToggleGroupItem>
      <UiToggleGroupItem value="cs">Čeština</UiToggleGroupItem>
    </UiToggleGroup>
    <UiInput :placeholder="t('table.search')" :aria-label="t('table.search')" />
    <p class="text-sm text-theme">{{ t("table.empty") }}</p>
    <div class="flex items-center justify-between gap-4">
      <span class="text-sm">Team: {{ team() }}</span>
      <UiButton size="sm" variant="outline" @click="add">Add member</UiButton>
    </div>
    <p class="text-sm text-theme">
      {{ new Intl.DateTimeFormat(locale, { dateStyle: "full" }).format(new Date(2026, 4, 9)) }}
    </p>
  </div>
</template>
