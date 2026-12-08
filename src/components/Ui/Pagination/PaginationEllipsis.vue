<script setup lang="ts">
import { useLocale } from "../../../composables/useLocale";
import { tv , type ClassValue } from "tailwind-variants";
import UiIcon from "../Icon/Icon.vue";

const paginationEllipsis = tv({
  base: "flex h-9 min-w-9 items-center justify-center text-theme",
});

interface Props {
  class?: ClassValue;
}

const props = defineProps<Props>();

const { t } = useLocale();
</script>

<template>
  <span
    data-slot="pagination-ellipsis"
    :class="[paginationEllipsis({ class: props.class })]"
  >
    <UiIcon name="lucide:ellipsis" class="size-4" aria-hidden="true" />
    <span class="sr-only">{{ t('pagination.more') }}</span>
  </span>
</template>
