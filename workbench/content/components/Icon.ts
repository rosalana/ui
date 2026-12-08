import { section, type ComponentArticle } from "../schema";

export default {
  category: "Data display",
  description: "Render any Iconify icon or an icon from the app's own collection.",
  guidance:
    "Pass name as set:icon, such as lucide:home or mdi:github. Every Iconify set works: UiIcon is the iconify-icon web component, which loads the icon from the Iconify API and draws it on the client, so it is safe with SSR. The icon is 1em by default; size it with Tailwind classes, and it takes the current text color.",
  sections: [
    section(
      "collections",
      "Icon collections",
      "The icons option of createRosalanaApp registers Iconify collections, so their icons draw without a request to the API. Pass a set from @iconify-json/*, or turn the app's own SVG files into a collection with createIconCollection. Read the files with import.meta.glob in the app, it runs when the app is built. Every file is named by its file name; pass names to pick the files and name them yourself, each by the end of its path. The viewBox sizes an icon, and fill=\"currentColor\" or stroke=\"currentColor\" makes it follow the text color.",
      `import { createIconCollection, createRosalanaApp } from "@rosalana/ui";
import { icons as mdi } from "@iconify-json/mdi";

const svgs = import.meta.glob<string>("/resources/icons/**/*.svg", {
  query: "?raw",
  import: "default",
  eager: true,
});

app.use(createRosalanaApp, {
  name: "Acme",
  icons: [
    mdi,
    // brand/logo.svg is app:logo
    createIconCollection("app", svgs),
    // or pick and name the files: brand:mark is brand/logo-mark.svg
    createIconCollection("brand", svgs, { mark: "brand/logo-mark.svg" }),
  ],
});`,
    ),
    section(
      "a11y",
      "Accessibility",
      "UiIcon is decorative by default and has no text. When a label or text sits next to it, hide the icon with aria-hidden. When it is the only content of a control, name the control with aria-label.",
    ),
  ],
  examples: [
    { file: "Sets", title: "Icon sets", description: "Names use the set:icon format; set-icon works too." },
    { file: "Sizes", title: "Sizes and color" },
    { file: "Local", title: "The app's own collection", description: "SVG files turned into a collection with createIconCollection, used as app:name." },
    { file: "Accessibility", title: "Decorative and labelled icons" },
  ],
} satisfies ComponentArticle;
