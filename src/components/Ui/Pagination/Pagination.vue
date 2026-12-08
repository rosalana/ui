<script setup lang="ts">
import type { PaginationRootEmits, PaginationRootProps } from "reka-ui";
import { PaginationRoot, useForwardPropsEmits } from "reka-ui";
import { tv, type ClassValue } from "tailwind-variants";
import { LayoutGroup } from "motion-v";
import { useId } from "vue";

const pagination = tv({
  base: "mx-auto flex w-full justify-center",
});

interface Props extends PaginationRootProps {
  class?: ClassValue;
}

const props = defineProps<Props>();
const emit = defineEmits<PaginationRootEmits>();

const forwarded = useForwardPropsEmits(props, emit);

// Scopes the indicator's layoutId, so it only slides between the pages of this pagination.
const layoutGroupId = useId();
</script>

<template>
  <PaginationRoot
    v-slot="slotProps"
    data-slot="pagination"
    v-bind="forwarded"
    :class="[pagination({ class: props.class })]"
  >
    <LayoutGroup :id="layoutGroupId">
      <slot v-bind="slotProps" />
    </LayoutGroup>
  </PaginationRoot>
</template>
