<script setup lang="ts">
import type { PrimitiveProps } from "reka-ui";
import type { ClassValue } from "tailwind-variants";
import { Primitive } from "reka-ui";
import { useLocale } from "../../../composables/useLocale";

interface Props extends PrimitiveProps {
  class?: ClassValue;
}

const props = defineProps<Props>();

const { t } = useLocale();
</script>

<template>
  <Primitive
    data-slot="breadcrumb"
    :as="as ?? 'nav'"
    :as-child="asChild"
    :aria-label="t('breadcrumb.label')"
    :class="props.class"
  >
    <slot />
  </Primitive>
</template>
