import { section, type ComponentArticle } from "../schema";

export default {
  category: "Overlays",
  description: "A dialog panel entering from an edge of the viewport.",
  guidance:
    "Compose it like a Dialog and pick the edge with the side prop of Content.",
  sections: [
    section(
      "anatomy",
      "How a sheet works",
      "A sheet is a Dialog that slides in from an edge of the screen, built from the same parts: Trigger, Content with Header, Title, Description and Footer, and Close. Content taller than the screen scrolls inside the sheet while the Footer keeps the actions in reach. Bind v-model:open to open or close it from code.",
    ),
  ],
  examples: [
    {
      file: "Sides",
      title: "Sides",
      description: "All four edges.",
    },
    {
      file: "EditProfile",
      title: "Edit form",
      description: "A form that closes the sheet once it is saved.",
    },
  ],
} satisfies ComponentArticle;
