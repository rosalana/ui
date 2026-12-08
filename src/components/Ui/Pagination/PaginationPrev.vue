<script setup lang="ts">
import type { PaginationPrevProps } from "reka-ui";
import { PaginationPrev, useForwardProps } from "reka-ui";
import type { ClassValue } from "tailwind-variants";
import { useLocale } from "../../../composables/useLocale";
import { paginationButton } from "./styles";
import UiIcon from "../Icon/Icon.vue";

interface Props extends PaginationPrevProps {
  class?: ClassValue;
}

const props = defineProps<Props>();
const forwarded = useForwardProps(props);

const { t } = useLocale();
</script>

<template>
  <PaginationPrev
    data-slot="pagination-prev"
    v-bind="forwarded"
    :aria-label="t('pagination.previous')"
    :class="[paginationButton({ class: props.class })]"
  >
    <slot>
      <UiIcon name="lucide:chevron-left" class="size-4" />
    </slot>
  </PaginationPrev>
</template>
