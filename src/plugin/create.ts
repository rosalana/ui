import type { CreateRosalanaUIOptions } from "./types";
import { afterAppCreated, createContext, provideContext } from "./context";
import { mountVirtual } from "./virtual";
import { configure as configureSonner } from "../composables/useSonner/state";
import { addCollection } from "iconify-icon";
/**
 * Vue plugin to initialize Rosalana UI context.
 */
export const createRosalanaApp = {
  install(
    app: any,
    options?: CreateRosalanaUIOptions | (() => CreateRosalanaUIOptions),
  ) {
    const resolved = typeof options === "function" ? options() : options || {};
    const context = createContext(resolved);
    provideContext(app, context);
    afterAppCreated(app, context);

    if (resolved.sonner) configureSonner(resolved.sonner);
    resolved.icons?.forEach((collection) => addCollection(collection));

    /** virtual layer */
    mountVirtual(app);
  },
};
