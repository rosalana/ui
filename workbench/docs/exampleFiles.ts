import type { Component } from "vue";

/** Runnable examples, loaded when their page opens. */
export const exampleComponents = import.meta.glob<Component>(
  ["../examples/*/*.vue", "!../examples/*/*.code.vue"],
  { import: "default" },
);

/** Sources shown next to the examples and indexed by the search. */
export const exampleSources = import.meta.glob<string>("../examples/*/*.vue", {
  eager: true,
  query: "?raw",
  import: "default",
});

/** Code split into files: `{file}.code/` holds every file of the app code, by its path in the app. */
const exampleCodeSources = import.meta.glob<string>("../examples/*/*.code/**/*.vue", {
  eager: true,
  query: "?raw",
  import: "default",
});

export const examplePath = (page: string, file: string) =>
  `../examples/${page}/${file}.vue`;

/** The files to show when the app code is split into a `{file}.code/` folder, sorted by path. */
export function exampleCodeFiles(page: string, file: string) {
  const folder = `../examples/${page}/${file}.code/`;
  return Object.entries(exampleCodeSources)
    .filter(([path]) => path.startsWith(folder))
    .map(([path, code]) => ({ filename: path.slice(folder.length), code: code.trim() }))
    .sort((a, b) => a.filename.localeCompare(b.filename));
}

/** The source to show: `{file}.code/`, `{file}.code.vue` when present, the example itself otherwise. */
export function exampleCode(page: string, file: string) {
  const files = exampleCodeFiles(page, file);
  if (files.length) return files.map((f) => f.code).join("\n\n");
  return (
    exampleSources[`../examples/${page}/${file}.code.vue`] ??
    exampleSources[examplePath(page, file)] ??
    ""
  ).trim();
}
