<script setup lang="ts">
import type { PaginationLastProps } from "reka-ui";
import { PaginationLast, useForwardProps } from "reka-ui";
import type { ClassValue } from "tailwind-variants";
import { useLocale } from "../../../composables/useLocale";
import { paginationButton } from "./styles";
import UiIcon from "../Icon/Icon.vue";

interface Props extends PaginationLastProps {
  class?: ClassValue;
}

const props = defineProps<Props>();
const forwarded = useForwardProps(props);

const { t } = useLocale();
</script>

<template>
  <PaginationLast
    data-slot="pagination-last"
    v-bind="forwarded"
    :aria-label="t('pagination.last')"
    :class="[paginationButton({ class: props.class })]"
  >
    <slot>
      <UiIcon name="lucide:chevrons-right" class="size-4" />
    </slot>
  </PaginationLast>
</template>
