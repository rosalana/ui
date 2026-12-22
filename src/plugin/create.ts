import type { CreateRosalanaUIOptions } from "./types";
import { afterAppCreated, createContext, provideContext } from "./context";
import { mountVirtual } from "./virtual";
import { configure as configureSonner } from "../composables/useSonner/state";
import { loadIcons } from "./icons";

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
    loadIcons(resolved.icons);

    /** virtual layer */
    mountVirtual(app);
  },
};
