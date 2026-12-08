<script setup lang="ts">
import { useLocale } from "../../../composables/useLocale";
import { computed, isRef, onMounted, useModel } from "vue";
import { ActionItem, ActionsEmits, ActionsProps } from "./types";
import {
  UiButton,
  UiDropdownMenu,
  UiDropdownMenuContent,
  UiDropdownMenuLabel,
  UiDropdownMenuSeparator,
  UiDropdownMenuTrigger,
  UiIcon,
} from "../../index";
import ActionMenuItems from "./ActionMenuItems.vue";

const props = withDefaults(defineProps<ActionsProps>(), {
  showEmptyState: true,
  avoidCollisions: true,
});

const emit = defineEmits<ActionsEmits>();

const visible = computed(() => {
  let is = props.items;
  if (typeof props.items === "function") {
    is = props.items();
  }

  if (isRef(is)) {
    is = is.value;
  }

  return (is as ActionItem[]).filter((item) => !item.hidden);
});

const open = useModel<"open", ActionsProps, "open">(props, "open");

onMounted(() => {
  if (props.defaultOpen) {
    open.value = true;
  }
});

const { t } = useLocale();
</script>
<template>
  <UiDropdownMenu
    v-if="!visible.length && !props.showEmptyState ? false : true"
    v-model:open="open"
    :modal="props.modal"
  >
    <UiDropdownMenuTrigger as-child>
      <slot name="trigger">
        <UiButton variant="ghost" size="icon-sm">
          <UiIcon name="lucide:more-vertical" class="size-4" />
        </UiButton>
      </slot>
    </UiDropdownMenuTrigger>
    <UiDropdownMenuContent
      :align="props.align"
      :align-flip="props.alignFlip"
      :align-offset="props.alignOffset"
      :arrow-padding="props.arrowPadding"
      :avoid-collisions="props.avoidCollisions"
      :collision-boundary="props.collisionBoundary"
      :collision-padding="props.collisionPadding"
      :disable-update-on-layout-shift="props.disableUpdateOnLayoutShift"
      :force-mount="props.forceMount"
      :hide-when-detached="props.hideWhenDetached"
      :loop="props.loop"
      :position-strategy="props.positionStrategy"
      :prioritize-position="props.prioritizePosition"
      :side="props.side"
      :side-flip="props.sideFlip"
      :side-offset="props.sideOffset"
      :update-position-strategy="props.updatePositionStrategy"
      :sticky="props.sticky"
      :class="props.class"
    >
      <template v-if="props.label">
        <UiDropdownMenuLabel>{{ props.label }}</UiDropdownMenuLabel>
        <UiDropdownMenuSeparator />
      </template>
      <!-- empty state -->
      <template v-if="!visible.length">
        <div class="px-2.5 py-1.5 text-sm text-theme">{{ t('actions.empty') }}</div>
      </template>

      <ActionMenuItems v-else :items="visible" menu="dropdown" />
    </UiDropdownMenuContent>
  </UiDropdownMenu>
</template>
