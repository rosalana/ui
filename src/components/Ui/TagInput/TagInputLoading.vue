<script setup lang="ts">
import type { ClassValue } from "tailwind-variants";
import { useLocale } from "../../../composables/useLocale";
import UiCommandLoading from "../Command/CommandLoading.vue";

interface Props {
  class?: ClassValue;
}

const props = defineProps<Props>();
const { t } = useLocale();
</script>

<template>
  <!-- Shown while `loading` is on the UiTagInput -->
  <UiCommandLoading data-slot="tag-input-loading" :class="props.class">
    <slot>{{ t("tagInput.loading") }}</slot>
  </UiCommandLoading>
</template>
