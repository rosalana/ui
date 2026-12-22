<script setup lang="ts" generic="T">
import { Primitive } from "reka-ui";
import { tv } from "tailwind-variants";
import { computed, onBeforeUnmount, onMounted, provide, ref, type ComponentPublicInstance } from "vue";
import { useLocale } from "../../../composables/useLocale";
import { draggableItemKey, draggableListKey, isOver, registerList, type DraggableList } from "./engine";
import type { DraggableChange, DraggableProps } from "./types";

const draggable = tv({ base: "" });

const props = withDefaults(defineProps<DraggableProps<T>>(), {
  pull: true,
  accept: true,
  sort: true,
});

const model = defineModel<T[]>({ default: () => [] });

const emit = defineEmits<{
  /** An item was picked up from this list. */
  start: [value: T];
  /** The item picked up from this list was dropped or the drag was canceled. */
  end: [value: T];
  /** The list changed by a drop, the place to save the new order. */
  change: [change: DraggableChange<T>];
}>();

const { t } = useLocale();
const root = ref<ComponentPublicInstance>();

const list: DraggableList = {
  el: () => root.value?.$el as HTMLElement | undefined,
  values: () => model.value,
  update: (values) => (model.value = values as T[]),
  group: () => props.group,
  disabled: () => props.disabled,
  sort: () => props.sort,
  pull: () => props.pull,
  accepts: (value) => (typeof props.accept === "function" ? props.accept(value) : props.accept),
  clone: (value) => {
    if (props.clone) return props.clone(value as T);
    return value && typeof value === "object" ? { ...value } : value;
  },
  onStart: (value) => emit("start", value as T),
  onEnd: (value) => emit("end", value as T),
  onChange: (change) => emit("change", change as DraggableChange<T>),
  announce: (event, position, total) => t(`draggable.${event}`, { position, total }),
};

provide(draggableListKey, list);
// Handles in this list but outside of its items don't belong to the item around the list
provide(draggableItemKey, undefined);

const over = computed(() => isOver(list));

let unregister: (() => void) | undefined;
onMounted(() => (unregister = registerList(list)));
onBeforeUnmount(() => unregister?.());
</script>

<template>
  <Primitive
    ref="root"
    data-slot="draggable"
    :data-drag="over ? 'over' : undefined"
    :data-disabled="disabled ? '' : undefined"
    :as="as"
    :as-child="asChild"
    :class="[draggable({ class: props.class })]"
  >
    <slot />
  </Primitive>
</template>
