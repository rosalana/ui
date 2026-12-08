<script setup lang="ts">
import type { PrimitiveProps } from "reka-ui";
import { Primitive } from "reka-ui";
import { tv , type ClassValue } from "tailwind-variants";

const breadcrumbLink = tv({
  base: [
    "inline-flex items-center gap-1.5 rounded-lg px-2 py-1",
    "border border-transparent",
    "transition-all duration-150",
    "hover:bg-muted hover:border-border/40 hover:text-foreground",
    "outline-none focus-visible:ring-2 focus-visible:ring-ring/30",
    "active:scale-[0.97]",
  ],
});

interface Props extends PrimitiveProps {
  class?: ClassValue;
}

const props = defineProps<Props>();
</script>

<template>
  <Primitive
    data-slot="breadcrumb-link"
    :as="as ?? 'a'"
    :as-child="asChild"
    :class="[breadcrumbLink({ class: props.class })]"
  >
    <slot />
  </Primitive>
</template>
