<script setup lang="ts">
import type { PrimitiveProps } from "reka-ui";
import { Primitive } from "reka-ui";
import { tv, type ClassValue } from "tailwind-variants";
import {
  computed,
  inject,
  onBeforeUnmount,
  onMounted,
  provide,
  ref,
  shallowRef,
  type ComponentPublicInstance,
} from "vue";
import { useLocale } from "../../../composables/useLocale";
import {
  createOffset,
  draggableItemKey,
  draggableListKey,
  draggableParentKey,
  itemState,
  keydown,
  press,
  registerItem,
  type DraggableItem,
} from "./engine";

const draggableItem = tv({
  base: [
    "outline-none focus-visible:ring-2 focus-visible:ring-ring/30 focus-visible:ring-offset-2 focus-visible:ring-offset-background",
    "data-[drag=placeholder]:opacity-40",
    "data-[drag=lifted]:relative data-[drag=lifted]:z-10 data-[drag=lifted]:ring-2 data-[drag=lifted]:ring-primary",
  ],
  variants: {
    // The whole item is what the user grabs
    grab: {
      true: "cursor-grab touch-manipulation select-none [-webkit-touch-callout:none]",
    },
  },
});

interface Props extends PrimitiveProps {
  /** The value from the list's v-model this item stands for. */
  value: any;
  /** The item can't be picked up, others still move around it. */
  disabled?: boolean;
  class?: ClassValue;
}

const props = defineProps<Props>();

const list = inject(draggableListKey);
if (!list) throw new Error("UiDraggableItem must be used inside UiDraggable");

const { t } = useLocale();
const root = ref<ComponentPublicInstance>();
const el = () => root.value?.$el as HTMLElement | undefined;

const item: DraggableItem = {
  list,
  parent: inject(draggableParentKey, undefined),
  el,
  value: () => props.value,
  disabled: () => props.disabled,
  handles: shallowRef<HTMLElement[]>([]),
  ...createOffset(el),
};
provide(draggableItemKey, item);
provide(draggableParentKey, item);

const state = computed(() => itemState(list, props.value));

// Handles are known once mounted, until then the item renders the same as on the server
const mounted = ref(false);
const grab = computed(
  () => mounted.value && !item.handles.value.length && !props.disabled && !list.disabled(),
);

let unregister: (() => void) | undefined;
onMounted(() => {
  unregister = registerItem(item);
  mounted.value = true;
});
onBeforeUnmount(() => unregister?.());

const onKeydown = (event: KeyboardEvent) => {
  if (grab.value) keydown(item, event);
};
</script>

<template>
  <Primitive
    ref="root"
    data-slot="draggable-item"
    :data-drag="state"
    :data-disabled="disabled ? '' : undefined"
    :as="as"
    :as-child="asChild"
    :tabindex="grab ? 0 : undefined"
    :aria-roledescription="grab ? t('draggable.item') : undefined"
    :class="[draggableItem({ grab, class: props.class })]"
    @pointerdown="press(item, $event)"
    @keydown="onKeydown"
  >
    <slot :dragging="!!state" />
  </Primitive>
</template>
