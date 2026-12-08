import { shallowReactive, toValue } from "vue";
import type { MaybeRefOrGetter } from "vue";
import { unrefElement } from "@vueuse/core";
import type { MaybeElement } from "@vueuse/core";
import type { ActionItem } from "../../components/blocks/Actions/types";

/** The items of a context menu, or a function returning them for the element that was right-clicked. */
export type ContextMenuItems =
  | ActionItem[]
  | ((element: HTMLElement) => ActionItem[]);

/** An element, a component, or a list of them, like a template ref inside `v-for`. */
export type ContextMenuTarget = MaybeRefOrGetter<
  MaybeElement | MaybeElement[] | null | undefined
>;

/**
 * Targets with a context menu of their own. They are read only on a right-click, so elements
 * rendered later, like new rows of a `v-for`, are covered without any bookkeeping.
 */
export const entries = new Set<{ target: ContextMenuTarget; items: ContextMenuItems }>();

/** The elements a target points to right now. */
function elementsOf(target: ContextMenuTarget): Element[] {
  const value = toValue(target);
  const list = Array.isArray(value) ? value : [value];
  return list
    .map((item) => unrefElement(item))
    .filter((element): element is HTMLElement => element instanceof Element);
}

/** Every element with a menu, the later registration winning on the same element. */
function currentMenus() {
  const menus = new Map<Element, ContextMenuItems>();
  entries.forEach(({ target, items }) => elementsOf(target).forEach((element) => menus.set(element, items)));
  return menus;
}

/** Menus for the whole page, the last one registered wins. */
export const fallbacks: ContextMenuItems[] = [];

/** What the open menu shows: its items and the element they belong to. */
export const state = shallowReactive<{
  items: ContextMenuItems | null;
  element: HTMLElement | null;
}>({ items: null, element: null });

/** Editable fields keep the browser's menu, with copy, paste and spell check. */
const EDITABLE = "input, textarea, select, [contenteditable]:not([contenteditable='false'])";

/** Marks an element whose area keeps the browser's own menu, inside a menu of an ancestor too. */
export const PREVENT_ATTRIBUTE = "data-prevent-context-menu";

/**
 * The menu for a right-clicked element: its own, the nearest ancestor's, or the page's. `null`
 * leaves the browser's menu, in editable fields and under `data-prevent-context-menu`.
 */
export function findMenu(target: Element | null) {
  if (!target || target.closest(EDITABLE)) return null;

  const menus = currentMenus();
  for (let element: Element | null = target; element; element = element.parentElement) {
    if (element.hasAttribute(PREVENT_ATTRIBUTE)) return null;
    const items = menus.get(element);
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
