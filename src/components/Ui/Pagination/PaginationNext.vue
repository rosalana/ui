<script setup lang="ts">
import type { PaginationNextProps } from "reka-ui";
import { PaginationNext, useForwardProps } from "reka-ui";
import type { ClassValue } from "tailwind-variants";
import { useLocale } from "../../../composables/useLocale";
import { paginationButton } from "./styles";
import UiIcon from "../Icon/Icon.vue";

interface Props extends PaginationNextProps {
  class?: ClassValue;
}

const props = defineProps<Props>();
const forwarded = useForwardProps(props);

const { t } = useLocale();
</script>

<template>
  <PaginationNext
    data-slot="pagination-next"
    v-bind="forwarded"
    :aria-label="t('pagination.next')"
    :class="[paginationButton({ class: props.class })]"
  >
    <slot>
      <UiIcon name="lucide:chevron-right" class="size-4" />
    </slot>
  </PaginationNext>
</template>
