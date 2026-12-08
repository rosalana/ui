<script setup lang="ts">
import type { PrimitiveProps } from "reka-ui";
import { Primitive } from "reka-ui";
import { tv , type ClassValue } from "tailwind-variants";

const breadcrumbItem = tv({
  base: "inline-flex min-w-0 items-center",
});

interface Props extends PrimitiveProps {
  class?: ClassValue;
}

const props = defineProps<Props>();
</script>

<template>
  <Primitive
    data-slot="breadcrumb-item"
    :as="as ?? 'li'"
    :as-child="asChild"
    :class="[breadcrumbItem({ class: props.class })]"
  >
    <slot />
  </Primitive>
</template>
