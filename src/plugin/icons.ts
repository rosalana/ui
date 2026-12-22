import type { IconifyIcon, IconifyJSON } from "iconify-icon";

/** Attributes of the root `<svg>` that describe the file, not how its shapes are drawn. */
const FILE_ATTRIBUTES = ["xmlns", "xmlns:xlink", "width", "height", "viewBox", "class", "style", "id", "data-name"];

/**
 * Turns the app's SVG files into an Iconify collection for the `icons` option of
 * `createRosalanaApp`, so `UiIcon` shows them as `{prefix}:{name}` with no request.
 *
 * `files` maps a file path to its markup, the way `import.meta.glob` with `?raw` reads them. The
 * glob has to stay in the app, it runs when the app is built. Without `names` every file is named
 * by its file name (`tiers/gold.svg` is `gold`); with `names` only the listed files are taken,
 * each under its name, by the end of its path (`"position-top": "positions/top.svg"`).
 *
 * The `viewBox` sizes an icon and the drawing attributes of the root (`fill="none"`,
 * `stroke="currentColor"`…) are kept, so an icon drawn in `currentColor` takes the text color.
 *
 * ```ts
 * const svgs = import.meta.glob<string>("/resources/icons/**\/*.svg", { query: "?raw", import: "default", eager: true });
 *
 * app.use(createRosalanaApp, { icons: [createIconCollection("local", svgs)] });
 * // <UiIcon name="local:gold" />
 * ```
 */
export function createIconCollection(
  prefix: string,
  files: Record<string, string>,
  names?: Record<string, string>,
): IconifyJSON {
  const entries = names
    ? Object.entries(names).flatMap(([name, path]) => {
        const svg = findFile(files, path);
        if (svg === undefined) console.warn(`[rosalana/ui] Icon "${prefix}:${name}" has no file "${path}".`);
        return svg === undefined ? [] : [[name, svg] as const];
      })
    : Object.entries(files).map(([path, svg]) => [fileName(path), svg] as const);

  return {
    prefix,
    icons: Object.fromEntries(entries.map(([name, svg]) => [name, svgToIcon(svg)])),
  };
}

function findFile(files: Record<string, string>, path: string): string | undefined {
  const suffix = path.replace(/^\.?\//, "");
  const key = Object.keys(files).find((file) => file === suffix || file.endsWith(`/${suffix}`));
  return key === undefined ? undefined : files[key];
}

function fileName(path: string): string {
  return path.split("/").pop()!.replace(/\.svg$/i, "");
}

function svgToIcon(svg: string): IconifyIcon {
  const root = svg.match(/<svg\b([^>]*)>/i)?.[1] ?? "";
  const inner = svg.replace(/^[\s\S]*?<svg\b[^>]*>/i, "").replace(/<\/svg>\s*$/i, "").trim();
  const attributes = [...root.matchAll(/([\w:-]+)\s*=\s*"([^"]*)"/g)];

  const viewBox = attributes.find(([, name]) => name === "viewBox")?.[2].trim().split(/[\s,]+/).map(Number);
  const [left = 0, top = 0, width = 24, height = 24] = viewBox ?? [];

  const drawing = attributes
    .filter(([, name]) => !FILE_ATTRIBUTES.includes(name))
    .map(([attribute]) => attribute)
    .join(" ");

  return { body: drawing ? `<g ${drawing}>${inner}</g>` : inner, left, top, width, height };
}

/**
 * Defines the `iconify-icon` element UiIcon renders, with the app's collections already in it.
 *
 * The order matters. The element upgrades the icons of a server rendered page the moment it is
 * defined and asks the Iconify API for every one it doesn't know. Defined on import, it did so
 * before the app registered its own icons, and those stayed empty. So it is only loaded here, and
 * takes the collections from `IconifyPreload` before it is defined.
 */
export function loadIcons(collections: IconifyJSON[] = []): void {
  if (typeof window === "undefined") return;

  (window as { IconifyPreload?: IconifyJSON[] }).IconifyPreload = collections;

  // Already defined for another app on the page or after a hot reload, it reads the preload only once.
  void import("iconify-icon").then(({ addCollection }) => collections.forEach((collection) => addCollection(collection)));
}
