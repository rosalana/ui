export interface Property {
  name: string;
  type: string;
  optional: boolean;
  description: string;
  default?: string;
}
export interface ComponentApi {
  name: string;
  group: string;
  kind: string;
  file: string;
  props: Property[];
  events: Property[];
  models: { name: string; type: string }[];
  slots: string[];
  slotProps: Property[];
  exposed: Property[];
  variants: Record<string, string[]>;
}
export interface ExportApi {
  name: string;
  kind: string;
  file: string;
  description: string;
  declaration: string;
  entry: string;
}
export interface DocSection {
  id: string;
  title: string;
  text?: string;
  code?: string;
  language?: string;
  /** Code split into files, shown as one code block with a tab per file. */
  files?: DocCodeFile[];
  /** Shown between the text and the code. */
  table?: DocTable;
}
/** Cells are plain text, `backticks` render as inline code. */
export interface DocTable {
  columns: string[];
  rows: string[][];
}
export interface DocCodeFile {
  filename: string;
  code: string;
  language?: string;
}
/** One runnable example: `workbench/examples/{page}/{file}.vue`, shown with its full source. */
export interface DocExample {
  /**
   * File name without `.vue`. A `{file}.code.vue` next to it replaces the shown source, and a
   * `{file}.code/` folder shows each of its files in a tab, named by its path in the folder.
   */
  file: string;
  title: string;
  description?: string;
  /** `center` (default) centers the example, `fill` stretches it, `flush` drops the padding. */
  preview?: "center" | "fill" | "flush";
  /** Let popovers and menus of the example reach outside its frame. */
  overflow?: boolean;
}
export interface DocExampleEntry extends DocExample {
  id: string;
}
export type DocStatus = "done" | "issues" | "unimplemented" | "deprecated";

export interface DocPage {
  id: string;
  title: string;
  group: string;
  description: string;
  kind: "guide" | "component" | "block" | "tool";
  sections: DocSection[];
  components?: ComponentApi[];
  symbols?: ExportApi[];
  examples?: DocExampleEntry[];
  integration?: boolean;
  status?: DocStatus;
  /** The known problem of a page with the `issues` status, shown under its warning. */
  issue?: string;
  /** External links shown under the description, e.g. the full docs of a re-exported package. */
  links?: DocLink[];
}
export interface DocLink {
  label: string;
  href: string;
  /** Iconify name, e.g. `mdi:github`. */
  icon?: string;
}
