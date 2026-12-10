<script setup lang="ts">
import { inject } from "vue";
import type { ClassValue } from "tailwind-variants";
import { useLocale } from "../../../composables/useLocale";
import UiCommandEmpty from "../Command/CommandEmpty.vue";
import { TAG_INPUT_CONTEXT } from "./context";

interface Props {
  class?: ClassValue;
}

const props = defineProps<Props>();
const { t } = useLocale();
const { search } = inject(TAG_INPUT_CONTEXT)!;
</script>

<template>
  <!-- Shown when nothing matches what's typed, never before something is typed -->
  <UiCommandEmpty v-if="search" data-slot="tag-input-empty" :class="props.class">
    <slot>{{ t("tagInput.empty") }}</slot>
  </UiCommandEmpty>
</template>
