import type { CreateRosalanaUIOptions } from "../src/plugin/types";
import { createIconCollection } from "../src/plugin/icons";

/** The documentation's own SVG files, shown on the Icon page as app:{name}. */
const appIcons = createIconCollection(
  "app",
  import.meta.glob<string>("./icons/*.svg", { query: "?raw", import: "default", eager: true }),
);
export const workbenchOptions: CreateRosalanaUIOptions = {
  name: "Rosalana UI documentation",
  locale: "en",
  colors: {
    primary: { color: "blue" },
    muted: { color: "stone" },
    theme: { color: "stone" },
  },
  icons: [appIcons],
};
