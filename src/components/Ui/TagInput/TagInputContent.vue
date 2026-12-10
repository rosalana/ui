<script setup lang="ts">
import type { ClassValue } from "tailwind-variants";
import UiComboboxContent from "../Combobox/ComboboxContent.vue";

interface Props {
  class?: ClassValue;
}

const props = defineProps<Props>();
</script>

<template>
  <!-- The suggestions open under the field, as wide as it is -->
  <UiComboboxContent :class="props.class">
    <slot />
  </UiComboboxContent>
</template>
