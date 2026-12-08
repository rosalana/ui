<script setup lang="ts">
import type { PaginationListItemProps } from "reka-ui";
import { injectPaginationRootContext, PaginationListItem, useForwardProps } from "reka-ui";
import type { ClassValue } from "tailwind-variants";
import { computed } from "vue";
import { motion } from "motion-v";
import { useLocale } from "../../../composables/useLocale";
import { paginationButton } from "./styles";

interface Props extends PaginationListItemProps {
  class?: ClassValue;
}

const props = defineProps<Props>();
const forwarded = useForwardProps(props);

const root = injectPaginationRootContext();
const selected = computed(() => root.page.value === props.value);

const { t } = useLocale();
</script>

<template>
  <PaginationListItem
    data-slot="pagination-list-item"
    v-bind="forwarded"
    :aria-label="t('pagination.page', { page: value })"
    :class="[paginationButton({ selected: selected, class: props.class })]"
  >
    <!-- One indicator that slides between the pages (layoutId is scoped per pagination) -->
    <motion.span
      v-if="selected"
      layout-id="pagination-page"
      aria-hidden="true"
      class="absolute inset-0 -z-10 rounded-lg bg-primary shadow-[0_2px_8px_-3px,0_4px_20px_-4px] shadow-primary/40"
      :transition="{ type: 'spring', stiffness: 500, damping: 35 }"
    />
    <slot>{{ value }}</slot>
  </PaginationListItem>
</template>
