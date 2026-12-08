<script setup lang="ts">
import type { HoverCardRootEmits, HoverCardRootProps } from "reka-ui";
import { HoverCardRoot } from "reka-ui";
import { computed, onBeforeUnmount, ref, watch } from "vue";
import { closeCard, hoverCardGroup, openCard } from "./group";

const props = withDefaults(defineProps<HoverCardRootProps>(), {
  openDelay: 300,
  closeDelay: 200,
  open: undefined,
});
const emit = defineEmits<HoverCardRootEmits>();

/** Follows `v-model:open` when it's bound, keeps its own state otherwise. */
const local = ref(props.open ?? props.defaultOpen ?? false);
const open = computed({
  get: () => props.open ?? local.value,
  set: (value: boolean) => {
    local.value = value;
    emit("update:open", value);
  },
});

const id = Symbol("hover-card");

watch(open, (value) => (value ? openCard(id) : closeCard(id)), { immediate: true });

// Another card opened: this one gives way at once instead of waiting for its close delay
watch(
  () => hoverCardGroup.active,
  (active) => {
    if (active && active !== id && open.value) open.value = false;
  },
);

onBeforeUnmount(() => closeCard(id));

/** No waiting while another card is open or was a moment ago. */
const openDelay = computed(() => (hoverCardGroup.warm ? 0 : props.openDelay));
</script>

<template>
  <HoverCardRoot
    data-slot="hover-card"
    v-model:open="open"
    :default-open="props.defaultOpen"
    :open-delay="openDelay"
    :close-delay="props.closeDelay"
  >
    <slot :open="open" />
  </HoverCardRoot>
</template>
