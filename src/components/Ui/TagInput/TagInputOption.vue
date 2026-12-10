<script setup lang="ts">
import { computed, inject, onBeforeUnmount, onMounted, ref } from "vue";
import type { ClassValue } from "tailwind-variants";
import UiCommandItem from "../Command/CommandItem.vue";
import { TAG_INPUT_CONTEXT } from "./context";

interface Props {
  value: string;
  disabled?: boolean;
  class?: ClassValue;
}

const props = defineProps<Props>();

const context = inject(TAG_INPUT_CONTEXT)!;

// A value that's already a tag isn't offered again
const picked = computed(() => context.tags.value.includes(props.value));

const item = ref<{ $el: HTMLElement } | null>(null);
let label = props.value;

// With `strict`, typing the label of an option (not only its value) picks it
let unregister = () => {};
onMounted(() => {
  label = item.value?.$el.textContent?.trim() || props.value;
  unregister = context.registerOption(props.value, () => label);
});
onBeforeUnmount(() => unregister());
</script>

<template>
  <UiCommandItem
    v-if="!picked"
    ref="item"
    data-slot="tag-input-option"
    :value="value"
    :disabled="disabled"
    :class="props.class"
  >
    <slot>{{ value }}</slot>
  </UiCommandItem>
</template>
