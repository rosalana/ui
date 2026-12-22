<script setup lang="ts">
import type { PrimitiveProps } from "reka-ui";
import { computed } from "vue";
import { Primitive } from "reka-ui";
import { tv, type VariantProps, type ClassValue } from "tailwind-variants";
import { UiIcon } from "../../index";

const alert = tv({
  base: [
    "relative w-full flex items-start gap-3 rounded-xl border p-4.5 text-sm",
    "bg-background text-foreground border border-border",
    "[&>[data-slot=icon]]:size-4.5 [&>[data-slot=icon]]:shrink-0",
    "transition-all duration-150",
  ],
  variants: {
    variant: {
      default:
        "[&>[data-slot=icon]]:text-white shadow-[0_2px_8px_-3px,0_4px_20px_-4px] bg-theme hover:brightness-105 border-theme text-white [&_[data-slot=alert-description]]:text-white shadow-primary/40 bg-primary border-primary",
      destructive:
        "[&>[data-slot=icon]]:text-white bg-destructive shadow-[0_2px_8px_-3px,0_4px_20px_-4px] hover:brightness-105 text-white [&_[data-slot=alert-description]]:text-white [&_[data-slot=alert-title]]:font-semibold border-destructive shadow-destructive/40",
      success: "[&>[data-slot=icon]]:text-success hover:bg-muted/20",
      warning: "[&>[data-slot=icon]]:text-warning hover:bg-muted/20",
      info: "[&>[data-slot=icon]]:text-info hover:bg-muted/20",
      outline: "border-border bg-background text-foreground hover:bg-muted/20",
      danger: "[&>[data-slot=icon]]:text-destructive hover:bg-muted/20",
    },
  },
  defaultVariants: {
    variant: "default",
  },
});

type AlertVariants = VariantProps<typeof alert>;

interface Props extends PrimitiveProps {
  variant?: AlertVariants["variant"];
  class?: ClassValue;
  icon?: string;
}

const props = withDefaults(defineProps<Props>(), {
  variant: "default",
});

const icon = computed(() => {
  if (props.variant === "default") return props.icon ?? "lucide:star";
  if (props.variant === "destructive" || props.variant === "danger")
    return props.icon ?? "lucide:alert-circle";
  if (props.variant === "success") return props.icon ?? "lucide:check-circle";
  if (props.variant === "warning") return props.icon ?? "lucide:alert-triangle";
  if (props.variant === "info") return props.icon ?? "lucide:info";
  if (props.variant === "outline") return props.icon ?? "lucide:info";
  return props.icon;
});
</script>

<template>
  <Primitive
    data-slot="alert"
    :as="props.as ?? 'div'"
    :as-child="asChild"
    role="alert"
    :class="[alert({ variant, class: props.class })]"
  >
    <UiIcon v-if="icon" :name="icon" />

    <div class="flex-1">
      <slot />
    </div>
  </Primitive>
</template>
