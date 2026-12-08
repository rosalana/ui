import { tryOnScopeDispose } from "@vueuse/core";
import { accessGlobal } from "../../plugin/virtual";
import { entries, fallbacks } from "./state";
import type { ContextMenuItems, ContextMenuTarget } from "./state";
import GlobalContextMenu from "./GlobalContextMenu.vue";

export type { ContextMenuItems, ContextMenuTarget } from "./state";

// Auto-register the menu into the virtual layer once.
accessGlobal(GlobalContextMenu);

/**
 * Gives elements a context menu of their own, opened by a right-click or a long press.
 *
 * Pass a template ref (or a list of them from `v-for`) and the items, as an array or a function
 * that receives the right-clicked element and returns them. The function runs every time the menu
 * opens, so the items always follow your data. Without a target the menu belongs to the whole page.
 *
 * The nearest element with a menu wins. Editable fields, areas marked `data-prevent-context-menu`,
 * items that are all hidden, elements without a menu on a page without one, and a second right-click
 * on the same spot keep the browser's own menu.
 *
 * The target is read only when something is right-clicked, so elements rendered later count too,
 * and the menu is let go when the component unmounts. No `onMounted` is needed.
 */
export function useContextMenu(items: ContextMenuItems): void;
export function useContextMenu(target: ContextMenuTarget, items: ContextMenuItems): void;
export function useContextMenu(
  ...args: [ContextMenuItems] | [ContextMenuTarget, ContextMenuItems]
) {
  if (args.length === 1) {
    const [items] = args;
    fallbacks.push(items);
    tryOnScopeDispose(() => {
      const index = fallbacks.lastIndexOf(items);
      if (index !== -1) fallbacks.splice(index, 1);
    });
    return;
  }

  const [target, items] = args;
  const entry = { target, items };
  entries.add(entry);
  tryOnScopeDispose(() => entries.delete(entry));
}
