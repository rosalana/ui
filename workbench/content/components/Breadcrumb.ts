import { section, type ComponentArticle } from "../schema";

export default {
  category: "Navigation",
  description: "Show the current page in its parent hierarchy.",
  guidance:
    "Put a Separator between the items and end with a Page for the current location.",
  sections: [
    section(
      "anatomy",
      "How a breadcrumb works",
      "UiBreadcrumbList holds the items, each with a UiBreadcrumbLink to a parent page or the UiBreadcrumbPage you are on. UiBreadcrumbLink renders an anchor; with as-child it styles the router's Link instead. UiBreadcrumbEllipsis stands in for hidden levels and can open a menu with them.",
    ),
  ],
  examples: [
    {
      file: "Links",
      title: "Basic",
      description: "Parent pages through Inertia's Link, the current page at the end.",
    },
    {
      file: "CustomSeparator",
      title: "Icons and a custom separator",
      description: "Icons inside the items and any content in the separator slot.",
    },
    {
      file: "Collapsed",
      title: "Collapsed levels",
      description: "The ellipsis opens a menu with the hidden levels.",
    },
  ],
} satisfies ComponentArticle;
