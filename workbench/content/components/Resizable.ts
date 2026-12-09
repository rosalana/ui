import { section, type ComponentArticle } from "../schema";

export default {
  category: "Layout",
  description: "Panels whose size can be adjusted by the user.",
  guidance:
    "Compose Panel and Handle under PanelGroup. Set minimum sizes so content remains usable when panels shrink.",
  sections: [
    section(
      "sizing",
      "Sizes",
      "The group fills its parent (size-full), so give it or its parent a height. Panel sizes are percentages and should add up to 100. Use min-size and max-size to keep panels usable. The line turns primary on hover and while dragging, and arrow keys on a focused handle resize by keyboard.",
    ),
  ],
  examples: [
    {
      file: "Horizontal",
      title: "Horizontal with grip",
      description: "A mail list next to the open message, with-handle shows a grip on the line.",
      preview: "fill",
    },
    {
      file: "Vertical",
      title: "Vertical and nested",
      description: "A vertical group nested in a panel: the document above its comments.",
      preview: "fill",
    },
  ],
} satisfies ComponentArticle;
