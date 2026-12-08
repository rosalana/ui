<script setup lang="ts">
import type { PrimitiveProps } from "reka-ui";
import { Primitive } from "reka-ui";
import { tv , type ClassValue } from "tailwind-variants";

const breadcrumbPage = tv({
  base: "inline-flex items-center gap-1.5 px-2 py-1 font-medium text-foreground",
});

interface Props extends PrimitiveProps {
  class?: ClassValue;
}

const props = defineProps<Props>();
</script>

<template>
  <Primitive
    data-slot="breadcrumb-page"
    :as="as ?? 'span'"
    :as-child="asChild"
    role="link"
    aria-disabled="true"
    aria-current="page"
    :class="[breadcrumbPage({ class: props.class })]"
  >
    <slot />
  </Primitive>
</template>
