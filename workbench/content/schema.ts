import type { DocCodeFile, DocExample, DocPage, DocSection } from "../docs/types";
/** Authored documentation. API tables and demo source are added by the registry. */
export type Article = Pick<DocPage, "title" | "description" | "sections"> & {
  examples?: DocExample[];
};
/** code is one snippet, or files shown as tabs of one code block. */
export const section = (
  id: string,
  title: string,
  text: string,
  code?: string | DocCodeFile[],
  language = "ts",
): DocSection =>
  Array.isArray(code)
    ? { id, title, text, files: code }
    : { id, title, text, code, language };

export interface ComponentArticle {
  category: string;
  description: string;
  guidance: string;
  sections?: DocSection[];
  examples?: DocExample[];
  integration?: boolean;
}
