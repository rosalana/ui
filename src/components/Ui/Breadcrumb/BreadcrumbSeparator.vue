<script setup lang="ts">
import type { PrimitiveProps } from "reka-ui";
import { Primitive } from "reka-ui";
import { tv , type ClassValue } from "tailwind-variants";
import UiIcon from "../Icon/Icon.vue";

const breadcrumbSeparator = tv({
  base: "flex items-center text-theme/60 [&>[data-slot=icon]]:size-3.5",
});

interface Props extends PrimitiveProps {
  class?: ClassValue;
}

const props = defineProps<Props>();
</script>

<template>
  <Primitive
    data-slot="breadcrumb-separator"
    :as="as ?? 'li'"
    :as-child="asChild"
    role="presentation"
    aria-hidden="true"
    :class="[breadcrumbSeparator({ class: props.class })]"
  >
    <slot>
      <UiIcon name="lucide:chevron-right" />
    </slot>
  </Primitive>
</template>
