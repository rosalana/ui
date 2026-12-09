import catalog from "virtual:workbench-catalog";
import type { Article, ComponentArticle } from "../content/schema";
import type { DocExample, DocExampleEntry, DocLink, DocPage, DocStatus, ExportApi } from "./types";

const slug = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, "-")
    .replace(/^-|-$/g, "");

const exampleEntries = (examples?: DocExample[]): DocExampleEntry[] | undefined =>
  examples?.map((example) => ({ ...example, id: `example-${slug(example.title)}` }));
const componentArticles = import.meta.glob<{ default: ComponentArticle }>(
  "../content/components/*.ts",
  { eager: true },
);
const componentNotes = Object.fromEntries(
  Object.entries(componentArticles).map(([path, article]) => [
    path.split("/").pop()!.replace(".ts", ""),
    article.default,
  ]),
);
import { DEPRECATED, DONE, WITH_ISSUES } from "../componentStatus";

/** Status of a page from componentStatus.ts. Only Ui components fall back to "unimplemented". */
function statusOf(id: string, kind: DocPage["kind"]): DocStatus | undefined {
  if (DEPRECATED.includes(id)) return "deprecated";
  if (DONE.includes(id)) return "done";
  if (Object.hasOwn(WITH_ISSUES, id)) return "issues";
  return kind === "component" ? "unimplemented" : undefined;
}

/** What is wrong with a page listed in WITH_ISSUES, if it says. Deprecation wins over it. */
const issueOf = (id: string, status: DocStatus | undefined) =>
  (status === "issues" && WITH_ISSUES[id]) || undefined;

const articles = import.meta.glob<{ default: Article }>(
  "../content/{guides,tools}/*.ts",
  { eager: true },
);
export const categories = [
  "Getting started",
  "Actions",
  "Forms",
  "Date & time",
  "Data display",
  "Feedback",
  "Overlays",
  "Navigation",
  "Layout",
  "Blocks",
  "Composables",
  "Helpers",
  "Integration",
];
const guideOrder = [
  "introduction",
  "installation",
  "design-system",
  "theming",
  "localization",
  "adapters",
  "inertia-ssr",
  "contributing",
];
const symbolPage = (symbol: ExportApi) => {
  const file = symbol.file;
  if (file.includes("node_modules/@rosalana/sandbox/")) return "sandbox";
  if (file.startsWith("src/local/")) return "local";
  if (file.startsWith("src/plugin/")) return "plugin-api";
  if (file.startsWith("src/helpers/"))
    return (
      (
        {
          text: "helpers-text",
          locale: "helpers-locale",
          modelModifiers: "helpers-model",
        } as Record<string, string>
      )[file.split("/").pop()!.replace(".ts", "")] ?? "helpers-text"
    );
  if (file.startsWith("src/composables/")) return file.split("/")[2];
  if (file.startsWith("src/components/")) return file.split("/")[3];
  return "plugin-api";
};
const REPOSITORY = "https://github.com/rosalana/ui";

/**
 * Link to the source on GitHub: a lone file (a helper), or the folder the files share (a component,
 * a composable with its index.ts). Nothing for code outside this repository (the re-exported Sandbox).
 */
function sourceLink(files: string[]): DocLink[] {
  const own = [...new Set(files)].filter((file) => file.startsWith("src/"));
  if (!own.length) return [];
  if (own.length === 1 && !/\/index\.\w+$/.test(own[0]) && !own[0].startsWith("src/components/")) {
    return [{ label: "View source", href: `${REPOSITORY}/blob/master/${own[0]}`, icon: "mdi:github" }];
  }
  const parts = own.map((file) => file.split("/").slice(0, -1));
  const common = parts[0].filter((part, i) => parts.every((p) => p[i] === part));
  return [{ label: "View source", href: `${REPOSITORY}/tree/master/${common.join("/")}`, icon: "mdi:github" }];
}
const familyMap = new Map<string, typeof catalog.components>();
for (const component of catalog.components) {
  const family = component.group;
  // RangeCalendar is independently documented although it shares the Calendar folder.
  const name = component.name === "UiRangeCalendar" ? "RangeCalendar" : family;
  familyMap.set(name, [...(familyMap.get(name) ?? []), component]);
}
const importExample = (names: string[]) =>
  names.length > 3
    ? `import {\n${names.map((name) => "  " + name + ",").join("\n")}\n} from '@rosalana/ui';`
    : `import { ${names.join(", ")} } from '@rosalana/ui';`;
const componentPages: DocPage[] = [...familyMap].map(([name, components]) => {
  const article = componentNotes[name];
  const group = article?.category ?? "Data display";
  const description = article?.description ?? `${name} components.`;
  const guidance =
    article?.guidance ?? "See the public API and complete example below.";
  const kind = components[0].kind === "block" ? "block" : "component";
  const statusId = name === "RangeCalendar" ? "Calendar" : name;
  const status = statusOf(statusId, kind);
  return {
    id: name,
    title: name.replace(/([a-z])([A-Z])/g, "$1 $2"),
    group,
    description,
    kind,
    status,
    issue: issueOf(statusId, status),
    components,
    integration: article?.integration,
    links: sourceLink(components.map((component) => component.file)),
    symbols: catalog.symbols.filter((s) => symbolPage(s) === name),
    examples: exampleEntries(article?.examples),
    sections: [
      {
        id: "usage",
        title: "Usage",
        text: guidance,
        code: importExample(
          name === "TextEffect"
            ? ["TextEffect"]
            : components.map((component) => component.name),
        ),
      },
      ...(article?.sections ?? []),
    ],
  };
});
const articlePages: DocPage[] = Object.entries(articles).map(
  ([path, module]) => {
    const id = path.split("/").pop()!.replace(".ts", "");
    const kind = path.includes("/guides/") ? "guide" : "tool";
    const symbols = catalog.symbols.filter((s) => symbolPage(s) === id);
    const status = statusOf(id, kind);
    return {
      id,
      ...module.default,
      kind,
      group:
        kind === "guide"
          ? "Getting started"
          : id.startsWith("helpers-")
            ? "Helpers"
            : ["sandbox", "local", "plugin-api"].includes(id)
              ? "Integration"
              : "Composables",
      status,
      issue: issueOf(id, status),
      links: [
        ...(module.default.links ?? []),
        ...sourceLink(symbols.map((symbol) => symbol.file)),
      ],
      symbols,
      examples: exampleEntries(module.default.examples),
    };
  },
);
// Keep every public runtime export discoverable, including utility render components.
for (const symbol of catalog.symbols) {
  if (
    [...componentPages, ...articlePages].some((p) =>
      p.symbols?.includes(symbol),
    )
  )
    continue;
  articlePages.find((p) => p.id === "plugin-api")!.symbols!.push(symbol);
}
export const pages: DocPage[] = [
  ...articlePages
    .filter((p) => p.kind === "guide")
    .sort((a, b) => guideOrder.indexOf(a.id) - guideOrder.indexOf(b.id)),
  ...componentPages.sort((a, b) => a.title.localeCompare(b.title, "en")),
  ...articlePages
    .filter((p) => p.kind === "tool")
    .sort((a, b) => a.title.localeCompare(b.title, "en")),
];
export const publicCatalog = catalog;
export const findPage = (id: string) => pages.find((p) => p.id === id);

export type DocumentationSection =
  "guides" | "components" | "blocks" | "composables" | "helpers";
export const documentationSections: DocumentationSection[] = [
  "guides",
  "components",
  "blocks",
  "composables",
  "helpers",
];
export function sectionForPage(page: DocPage): DocumentationSection {
  if (page.kind === "component") return "components";
  if (page.kind === "block") return "blocks";
  if (page.group === "Composables") return "composables";
  if (page.group === "Helpers") return "helpers";
  return "guides";
}
/** The pages of a section in the order of its navigation: by category, as the menu lists them. */
export function pagesForSection(section: DocumentationSection) {
  const inSection = pages.filter((page) => sectionForPage(page) === section);
  return categories.flatMap((category) =>
    inSection.filter((page) => page.group === category),
  );
}
