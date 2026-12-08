import {
  computed,
  getCurrentInstance,
  shallowReactive,
  toValue,
  type App,
  type ComputedRef,
  type MaybeRefOrGetter,
} from "vue";
import { tryOnScopeDispose } from "@vueuse/core";
import type { Crumb } from "./types";

type Registration = { items: MaybeRefOrGetter<Crumb[]> };

// One registry per app instance, so every SSR request starts empty and nothing leaks between users.
const registries = new WeakMap<App, Map<string, Registration[]>>();

function registry(): Map<string, Registration[]> {
  const app = getCurrentInstance()?.appContext.app;
  if (!app) throw new Error("Breadcrumbs can only be used in the setup of a component.");

  let entries = registries.get(app);
  if (!entries) {
    entries = shallowReactive(new Map<string, Registration[]>());
    registries.set(app, entries);
  }
  return entries;
}

/**
 * Sets the levels of the breadcrumb rendered by `<UiBreadcrumb :name="name" />`, wherever it is in the app.
 *
 * Call it in the setup of a page: the breadcrumb in the layout shows the levels until the page unmounts.
 * The items can be a ref or a getter, so they follow the page's data. When more components set the same
 * name, the last one wins and the previous one comes back once it unmounts.
 */
export function useBreadcrumbs(
  name: string,
  items: MaybeRefOrGetter<Crumb[]>,
): void {
  const entries = registry();
  const registration: Registration = { items };
  entries.set(name, [...(entries.get(name) ?? []), registration]);

  tryOnScopeDispose(() => {
    const rest = (entries.get(name) ?? []).filter((r) => r !== registration);
    if (rest.length) entries.set(name, rest);
    else entries.delete(name);
  });
}

/** The levels last set under the name, undefined when nothing set them. */
export function useRegisteredBreadcrumbs(
  name: MaybeRefOrGetter<string | undefined>,
): ComputedRef<Crumb[] | undefined> {
  const entries = registry();
  return computed(() => {
    const key = toValue(name);
    const list = key ? entries.get(key) : undefined;
    const last = list?.[list.length - 1];
    return last ? toValue(last.items) : undefined;
  });
}
