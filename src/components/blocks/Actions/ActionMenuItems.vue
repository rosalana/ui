<script setup lang="ts">
import { computed } from "vue";
import type { ActionItem } from "./types";
import UiIcon from "../../Ui/Icon/Icon.vue";
import UiDropdownMenuItem from "../../Ui/DropdownMenu/DropdownMenuItem.vue";
import UiDropdownMenuCheckboxItem from "../../Ui/DropdownMenu/DropdownMenuCheckboxItem.vue";
import UiDropdownMenuLabel from "../../Ui/DropdownMenu/DropdownMenuLabel.vue";
import UiDropdownMenuSeparator from "../../Ui/DropdownMenu/DropdownMenuSeparator.vue";
import UiDropdownMenuShortcut from "../../Ui/DropdownMenu/DropdownMenuShortcut.vue";
import UiDropdownMenuSub from "../../Ui/DropdownMenu/DropdownMenuSub.vue";
import UiDropdownMenuSubTrigger from "../../Ui/DropdownMenu/DropdownMenuSubTrigger.vue";
import UiDropdownMenuSubContent from "../../Ui/DropdownMenu/DropdownMenuSubContent.vue";
import UiContextMenuItem from "../../Ui/ContextMenu/ContextMenuItem.vue";
import UiContextMenuCheckboxItem from "../../Ui/ContextMenu/ContextMenuCheckboxItem.vue";
import UiContextMenuLabel from "../../Ui/ContextMenu/ContextMenuLabel.vue";
import UiContextMenuSeparator from "../../Ui/ContextMenu/ContextMenuSeparator.vue";
import UiContextMenuShortcut from "../../Ui/ContextMenu/ContextMenuShortcut.vue";
import UiContextMenuSub from "../../Ui/ContextMenu/ContextMenuSub.vue";
import UiContextMenuSubTrigger from "../../Ui/ContextMenu/ContextMenuSubTrigger.vue";
import UiContextMenuSubContent from "../../Ui/ContextMenu/ContextMenuSubContent.vue";

/**
 * Renders action items into a dropdown menu or a context menu, the same way in both.
 * Shared by the Actions block and `useContextMenu`.
 */
const props = defineProps<{
  items: ActionItem[];
  menu: "dropdown" | "context";
}>();

const parts = {
  dropdown: {
    Item: UiDropdownMenuItem,
    CheckboxItem: UiDropdownMenuCheckboxItem,
    Label: UiDropdownMenuLabel,
    Separator: UiDropdownMenuSeparator,
    Shortcut: UiDropdownMenuShortcut,
    Sub: UiDropdownMenuSub,
    SubTrigger: UiDropdownMenuSubTrigger,
    SubContent: UiDropdownMenuSubContent,
  },
  context: {
    Item: UiContextMenuItem,
    CheckboxItem: UiContextMenuCheckboxItem,
    Label: UiContextMenuLabel,
    Separator: UiContextMenuSeparator,
    Shortcut: UiContextMenuShortcut,
    Sub: UiContextMenuSub,
    SubTrigger: UiContextMenuSubTrigger,
    SubContent: UiContextMenuSubContent,
  },
};

const part = computed(() => parts[props.menu]);

/** Hidden items left out, and no divider at the ends or right after another one. */
const visible = computed(() => {
  const list = props.items.filter((item) => !item.hidden);
  return list.filter((item, index) => {
    if (!item.divider) return true;
    const previous = list[index - 1];
    return index > 0 && index < list.length - 1 && !previous?.divider;
  });
});

function onSelect(event: Event, item: ActionItem) {
  if (item.preserve) event.preventDefault();
  item.onClick?.();
}
</script>

<template>
  <template v-for="(item, index) in visible" :key="`${index}-${item.label ?? item.heading ?? ''}`">
    <component :is="part.Separator" v-if="item.divider" />
    <component :is="part.Label" v-else-if="item.heading">
      {{ item.heading }}
    </component>
    <component :is="part.Sub" v-else-if="item.children?.length">
      <component :is="part.SubTrigger" :class="item.class" :disabled="item.disabled">
        <UiIcon v-if="item.icon" :name="item.icon" />
        {{ item.label }}
      </component>
      <component :is="part.SubContent">
        <ActionMenuItems :items="item.children" :menu="menu" />
      </component>
    </component>
    <component
      :is="part.CheckboxItem"
      v-else-if="item.checked !== undefined"
      :model-value="item.checked"
      :class="item.class"
      :disabled="item.disabled"
      @select="onSelect($event, item)"
    >
      <UiIcon v-if="item.icon" :name="item.icon" />
      {{ item.label }}
      <component :is="part.Shortcut" v-if="item.shortcut">{{ item.shortcut }}</component>
    </component>
    <component
      :is="part.Item"
      v-else
      :variant="item.danger ? 'destructive' : 'default'"
      :class="item.class"
      :disabled="item.disabled"
      @select="onSelect($event, item)"
    >
      <UiIcon v-if="item.icon" :name="item.icon" />
      {{ item.label }}
      <component :is="part.Shortcut" v-if="item.shortcut">{{ item.shortcut }}</component>
    </component>
  </template>
</template>
