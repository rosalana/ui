import { section, type Article } from "../schema";

export default {
  title: "Plugin API",
  description:
    "Plugin registration, context, colors, icons, translations and global UI.",
  sections: [
    section(
      "usage",
      "Register once",
      "createRosalanaApp is a Vue plugin object. Pass an options object or a factory returning options. The plugin registers colors, icon collections and the global virtual layer.",
      `app.use(createRosalanaApp, {
  name: 'Workspace',
  locale: 'en',
  colors: { primary: { color: 'blue' } },
});`,
    ),
    section(
      "icons",
      "Register icon collections",
      "UiIcon loads icons from the Iconify API on its own. The icons option registers Iconify collections up front, so their icons draw without a request: sets from @iconify-json/*, or the app's own SVG files through createIconCollection.",
      `import { icons as mdi } from '@iconify-json/mdi';

const svgs = import.meta.glob<string>('/resources/icons/*.svg', { query: '?raw', import: 'default', eager: true });

app.use(createRosalanaApp, {
  icons: [mdi, createIconCollection('app', svgs)],
});
// resources/icons/mark.svg is <UiIcon name="app:mark" />`,
    ),
    section(
      "global",
      "Global UI layer",
      "accessGlobal registers a component in the plugin virtual layer. useConfirm and useSonner already register their own components. Avoid registering the same global component repeatedly.",
    ),
    section(
      "reference",
      "Related guides",
      "Installation covers bootstrap. Context & adapters covers backend persistence. Theming & colors covers palette configuration. Localization covers message fallback and runtime locale changes. The reference below lists all public plugin values and types.",
    ),
  ],
} satisfies Article;
