<script setup lang="ts">
import type { MenubarRootEmits, MenubarRootProps } from "reka-ui";
import { MenubarRoot, useForwardPropsEmits } from "reka-ui";
import { tv, type ClassValue } from "tailwind-variants";

const menubar = tv({
  base: [
    "flex items-center gap-1",
    "rounded-xl border bg-background p-1",
    "shadow-[0_2px_8px_-3px,0_4px_20px_-4px] shadow-muted/40",
  ],
});

interface Props extends MenubarRootProps {
  class?: ClassValue;
}

const props = defineProps<Props>();
const emit = defineEmits<MenubarRootEmits>();
const forwarded = useForwardPropsEmits(props, emit);
</script>

<template>
  <MenubarRoot
    data-slot="menubar"
    v-bind="forwarded"
    :class="[menubar({ class: props.class })]"
  >
    <slot />
  </MenubarRoot>
</template>
