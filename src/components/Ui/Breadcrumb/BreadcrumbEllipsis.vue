<script setup lang="ts">
import { useLocale } from "../../../composables/useLocale";
import type { PrimitiveProps } from "reka-ui";
import { Primitive } from "reka-ui";
import { tv , type ClassValue } from "tailwind-variants";
import UiIcon from "../Icon/Icon.vue";

const breadcrumbEllipsis = tv({
  base: [
    "inline-flex size-7 items-center justify-center rounded-lg",
    "border border-transparent",
    "transition-all duration-150",
    "hover:bg-muted hover:border-border/40 hover:text-foreground",
    "data-[state=open]:bg-muted data-[state=open]:border-border/40 data-[state=open]:text-foreground",
    "outline-none focus-visible:ring-2 focus-visible:ring-ring/30",
    "active:scale-[0.97]",
  ],
});

interface Props extends PrimitiveProps {
  class?: ClassValue;
}

const props = defineProps<Props>();

const { t } = useLocale();
</script>

<template>
  <Primitive
    data-slot="breadcrumb-ellipsis"
    :as="as ?? 'span'"
    :as-child="asChild"
    :class="[breadcrumbEllipsis({ class: props.class })]"
  >
    <slot>
      <UiIcon name="lucide:ellipsis" class="size-4" aria-hidden="true" />
    </slot>
    <span class="sr-only">{{ t('more') }}</span>
  </Primitive>
</template>
