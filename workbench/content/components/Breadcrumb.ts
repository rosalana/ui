import { section, type ComponentArticle } from "../schema";

export default {
  category: "Navigation",
  description: "Show the current page in its parent hierarchy.",
  guidance:
    "Pass the levels as items, or compose List, Item, Link, Separator and Page by hand in the slot.",
  sections: [
    section(
      "anatomy",
      "How a breadcrumb works",
      "With items, UiBreadcrumb renders every level itself: links for levels with href, the last one as the current page, and max collapses the middle into a menu. Levels without href call @select, for navigation that is not a page visit. When you need your own markup, the default slot replaces the rendering completely and gets the levels as items.",
    ),
    section(
      "pages",
      "Breadcrumbs set by the page",
      "The breadcrumb usually lives in a layout while every page knows its own levels. Give it a name in the layout and set the levels with useBreadcrumbs in the page. They stay until the page unmounts, items on the layout show on pages that set none, and different names never touch each other.",
      [
        {
          filename: "Layout.vue",
          language: "vue",
          code: `<template>
  <header>
    <UiBreadcrumb name="app" :items="[{ label: 'Home', href: '/' }]" />
  </header>
  <main>
    <slot />
  </main>
</template>`,
        },
        {
          filename: "Settings.vue",
          language: "vue",
          code: `<script setup lang="ts">
import { useBreadcrumbs } from "@rosalana/ui";

useBreadcrumbs("app", [
  { label: "Home", href: "/" },
  { label: "Settings" },
]);
</script>`,
        },
      ],
    ),
  ],
  examples: [
    {
      file: "Data",
      title: "From data",
      description: "Levels as items, the second one collapsed with max.",
    },
    {
      file: "Pages",
      title: "Set by the page",
      description: "Each page sets the levels of the layout's breadcrumb with useBreadcrumbs.",
    },
    {
      file: "Folders",
      title: "File browser",
      description: "Levels without href call @select to move up in the folders.",
    },
    {
      file: "CustomSeparator",
      title: "Custom rendering",
      description: "The slot composes the parts by hand with the levels from items.",
    },
    {
      file: "Links",
      title: "Composed by hand",
      description: "The parts without items, with Inertia's Link through as-child.",
    },
  ],
} satisfies ComponentArticle;
