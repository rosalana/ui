<script setup lang="ts">
import type { PrimitiveProps } from "reka-ui";
import { Primitive } from "reka-ui";
import { tv, type ClassValue } from "tailwind-variants";
import { computed, inject, onBeforeUnmount, onMounted, ref, type ComponentPublicInstance } from "vue";
import { useLocale } from "../../../composables/useLocale";
import Icon from "../Icon/Icon.vue";
import { draggableItemKey, keydown } from "./engine";

const draggableHandle = tv({
  base: [
    "inline-flex shrink-0 cursor-grab touch-none select-none items-center justify-center [-webkit-touch-callout:none]",
    "rounded-md text-theme transition-colors hover:text-foreground",
    "outline-none focus-visible:ring-2 focus-visible:ring-ring/30 focus-visible:ring-offset-2 focus-visible:ring-offset-background",
    "disabled:pointer-events-none disabled:opacity-50",
    "[&_[data-slot=icon]]:pointer-events-none [&_[data-slot=icon]:not([class*='size-'])]:size-4",
  ],
});

interface Props extends PrimitiveProps {
  class?: ClassValue;
}

const props = withDefaults(defineProps<Props>(), { as: "button" });

const item = inject(draggableItemKey, undefined);
if (!item) throw new Error("UiDraggableHandle must be used inside UiDraggableItem");

const { t } = useLocale();
const root = ref<ComponentPublicInstance>();
const disabled = computed(() => item.disabled() || item.list.disabled());

let el: HTMLElement | undefined;
onMounted(() => {
  el = root.value?.$el as HTMLElement;
  item.handles.value = [...item.handles.value, el];
});
onBeforeUnmount(() => {
  item.handles.value = item.handles.value.filter((handle) => handle !== el);
});
</script>

<template>
  <Primitive
    ref="root"
    data-slot="draggable-handle"
    :as="as"
    :as-child="asChild"
    :type="as === 'button' && !asChild ? 'button' : undefined"
    :disabled="disabled || undefined"
    :aria-label="t('draggable.handle')"
    :class="[draggableHandle({ class: props.class })]"
    @keydown="keydown(item, $event)"
  >
    <slot>
      <Icon name="lucide:grip-vertical" />
    </slot>
  </Primitive>
</template>
