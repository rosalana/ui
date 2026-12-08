import { toValue, watch } from "vue";
import type { MaybeRefOrGetter } from "vue";
import { tryOnScopeDispose, unrefElement } from "@vueuse/core";
import type { MaybeElement } from "@vueuse/core";
import { accessGlobal } from "../../plugin/virtual";
import { fallbacks, registry } from "./state";
import type { ContextMenuItems } from "./state";
import GlobalContextMenu from "./GlobalContextMenu.vue";

export type { ContextMenuItems } from "./state";

// Auto-register the menu into the virtual layer once.
accessGlobal(GlobalContextMenu);

/** An element, a component, or a list of them, like a template ref inside `v-for`. */
export type ContextMenuTarget = MaybeRefOrGetter<
  MaybeElement | MaybeElement[] | null | undefined
>;

/**
 * Gives elements a context menu of their own, opened by a right-click or a long press.
 *
 * Pass a template ref (or a list of them from `v-for`) and the items, as an array or a function
 * that receives the right-clicked element and returns them. The function runs every time the menu
 * opens, so the items always follow your data. Without a target the menu belongs to the whole page.
 *
 * The nearest element with a menu wins. Editable fields, elements without a menu on a page without
 * one, and a second right-click on the same spot keep the browser's own menu. The element is picked up
 * once it renders and let go when the component unmounts, so no `onMounted` is needed.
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
  let registered: Element[] = [];

  function release() {
    registered.forEach((element) => registry.delete(element));
    registered = [];
  }

  const stop = watch(
    () => {
      const value = toValue(target);
      const list = Array.isArray(value) ? value : [value];
      return list
        .map((item) => unrefElement(item))
        .filter((element): element is HTMLElement => element instanceof Element);
    },
    (elements) => {
      release();
      elements.forEach((element) => registry.set(element, items));
      registered = elements;
    },
    { immediate: true, flush: "post", deep: true },
  );

  tryOnScopeDispose(() => {
    stop();
    release();
  });
}
