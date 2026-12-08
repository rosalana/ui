import { shallowReactive } from "vue";
import type { ActionItem } from "../../components/blocks/Actions/types";

/** The items of a context menu, or a function returning them for the element that was right-clicked. */
export type ContextMenuItems =
  | ActionItem[]
  | ((element: HTMLElement) => ActionItem[]);

/** Elements with a context menu of their own. */
export const registry = new WeakMap<Element, ContextMenuItems>();

/** Menus for the whole page, the last one registered wins. */
export const fallbacks: ContextMenuItems[] = [];

/** What the open menu shows: its items and the element they belong to. */
export const state = shallowReactive<{
  items: ContextMenuItems | null;
  element: HTMLElement | null;
}>({ items: null, element: null });

/** Editable fields keep the browser's menu, with copy, paste and spell check. */
const EDITABLE = "input, textarea, select, [contenteditable]:not([contenteditable='false'])";

/** The menu for a right-clicked element: its own, the nearest ancestor's, or the page's. */
export function findMenu(target: Element | null) {
  if (!target || target.closest(EDITABLE)) return null;

  for (let element: Element | null = target; element; element = element.parentElement) {
    const items = registry.get(element);
    if (items) return { items, element: element as HTMLElement };
  }

  const items = fallbacks.at(-1);
  return items ? { items, element: document.body } : null;
}

export function resolveItems(items: ContextMenuItems, element: HTMLElement) {
  return typeof items === "function" ? items(element) : items;
}

/** Whether anything would show, once hidden items and dividers are left out. */
export function hasVisibleItems(items: ActionItem[]) {
  return items.some((item) => !item.hidden && !item.divider);
}
