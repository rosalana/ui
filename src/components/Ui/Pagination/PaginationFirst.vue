<script setup lang="ts">
import type { PaginationFirstProps } from "reka-ui";
import { PaginationFirst, useForwardProps } from "reka-ui";
import type { ClassValue } from "tailwind-variants";
import { useLocale } from "../../../composables/useLocale";
import { paginationButton } from "./styles";
import UiIcon from "../Icon/Icon.vue";

interface Props extends PaginationFirstProps {
  class?: ClassValue;
}

const props = defineProps<Props>();
const forwarded = useForwardProps(props);

const { t } = useLocale();
</script>

<template>
  <PaginationFirst
    data-slot="pagination-first"
    v-bind="forwarded"
    :aria-label="t('pagination.first')"
    :class="[paginationButton({ class: props.class })]"
  >
    <slot>
      <UiIcon name="lucide:chevrons-left" class="size-4" />
    </slot>
  </PaginationFirst>
</template>
