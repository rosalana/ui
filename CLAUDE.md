# CLAUDE.md

This is the Rosalana UI package (`@rosalana/ui`) - a Vue 3 plugin providing consistent styling and behavior across all SaaS applications in the Rosalana ecosystem.

## Core Purpose

A centralized UI library ensuring:
- Consistent theming (colors, dark mode) across apps
- Shared composables for auth, preferences, HTTP
- Reusable headless components with Tailwind styling
- Integration with Laravel/Inertia backend

## Architecture Principles

### 1. Context-First Design
Everything flows through `RosalanaUIContext` - a reactive object provided to the entire app:
```typescript
app.use(createRosalanaApp, {
  name: 'AppName',
  colors: { primary: 'blue' },
  adapters: { preferences: async (data) => { /* sync with backend */ } }
})
```

Access context via `useAppContext()` (reactive) or `useAppDefaults()` (immutable reference).

### 2. Adapter Pattern for Backend Sync
Adapters connect UI state to backend persistence. They're bidirectional - changes from either side sync automatically:
```typescript
adapters: {
  preferences: async (data) => await api.post('/preferences', data)
}
```

### 3. CSS Variables for Dynamic Theming
Colors are injected as CSS custom properties at runtime (`--color-primary-500`, etc.). No rebuild needed for theme changes. All colors support light/dark mode variants.

### 4. Inertia Integration
User and preferences data come from Inertia page props, not a separate state store. Composables like `useUser()` and `usePreferences()` read directly from `usePage().props`.

## Design System

Rosalana UI uses a **clean, modern, approachable** design language focused on creativity and warmth. The goal is to feel inviting and memorable without being flashy or corporate.

### Design Principles

1. **Soft & Rounded** - Use generous border-radius (`rounded-xl`, `rounded-2xl`) for a friendly, approachable feel
2. **Diffuse Shadows** - Soft, spread shadows instead of harsh ones. Color-tinted shadows for depth
3. **Clean & Minimal** - No heavy gradients or glassmorphism. Solid colors with subtle depth
4. **Warm & Inviting** - Design should feel like home, spark creativity, not cold corporate UI
5. **Subtle Animations** - Spring-based micro-interactions using `motion-v` for satisfying feedback

### Visual Style Guide

**Shadows:**
```css
/* Soft colored shadow pattern */
shadow-[0_2px_8px_-3px,0_4px_20px_-4px] shadow-primary/40
```

**Border Radius:**
- Default: `rounded-xl` (12px)
- Large: `rounded-2xl` (16px)
- Small: `rounded-lg` (8px)

**Interactions:**
- `active:scale-[0.97]` - Satisfying press feedback
- `hover:brightness-105` - Subtle hover brightening
- Spring animations via `motion-v` for enter/exit states

**Colors:**
- Use semantic color tokens (`primary`, `secondary`, `muted`, `destructive`)
- Color-tinted shadows matching the element's color
- Maintain good contrast for accessibility

### Animation with motion-v

Use `motion-v` (Vue port of motion.dev) for every micro-interactions and animations. Prefer spring-based transitions for a natural feel.:

```vue
<script setup>
import { AnimatePresence, motion } from "motion-v"
</script>

<template>
  <!-- Enter/exit animations -->
  <AnimatePresence>
    <motion.div
      v-if="visible"
      :initial="{ opacity: 0, scale: 0.95 }"
      :animate="{ opacity: 1, scale: 1 }"
      :exit="{ opacity: 0, scale: 0.95 }"
      :transition="{ type: 'spring', stiffness: 400, damping: 25 }"
    />
  </AnimatePresence>

  <!-- Reactive animations -->
  <motion.span
    :animate="isActive ? { width: 'auto', opacity: 1 } : { width: 0, opacity: 0 }"
    :transition="{ type: 'spring', stiffness: 400, damping: 25 }"
  />
</template>
```

**Tip:** When animating elements that need to collapse (like hover arrows), animate both `width` and `marginLeft` (negative margin to compensate for flex gap).

### Reference Component: UiButton

`UiButton` (`components/Ui/Button/Button.vue`) demonstrates all design principles:
- Soft shadows with color tinting
- Spring animations for loading spinner and hover arrow
- `active:scale-[0.97]` press feedback
- Clean variants without heavy effects

## Project Structure

```
src/
├── plugin/           # Core plugin system
│   ├── create.ts     # Vue plugin installation
│   ├── context.ts    # Context creation & injection
│   ├── adapter.ts    # Reactive backend adapters
│   ├── colors.ts     # CSS variable generation
│   └── types.ts      # TypeScript definitions
├── composables/      # Vue composables
│   ├── useTheme.ts   # Light/dark mode management
│   ├── useUser.ts    # Current authenticated user
│   ├── usePreferences.ts
│   └── useFetch.ts   # Axios-based HTTP client
├── components/
│   ├── Ui/           # Primitive UI components (reka-ui wrappers)
│   └── Blocks/       # Composed UI blocks (use Ui components)
└── tailwind.css      # Tailwind v4 theme config
```

## Components Architecture

### Ui vs Blocks

**Ui/** - Primitive components wrapping reka-ui headless primitives:
- Direct 1:1 mapping with reka-ui components
- Styled with Tailwind + tailwind-variants
- Highly composable, maximum flexibility via props/slots
- Examples: `UiButton`, `UiDialog`, `UiSelect`, `UiTabs`

**Blocks/** - Pre-composed UI patterns:
- Combine multiple Ui components into ready-to-use blocks
- Opinionated layout and structure
- Less flexible but faster to use
- Examples: `BlocksLoginForm`, `BlocksDataTable`, `BlocksUserMenu`

### Component Hierarchy

```
Blocks (high-level, opinionated)
   ↓ uses
Ui (primitives, flexible)
   ↓ wraps
reka-ui (headless, accessible)
```

### Available Ui Components

| Category | Components |
|----------|------------|
| **Form** | Input, NumberField, DateInput, TimePicker, Textarea, Label, Checkbox, RadioGroup, Switch, Select, Combobox, Slider, PinInput |
| **Feedback** | Alert, Badge, Chip, Progress, Skeleton |
| **Overlay** | Dialog, Popover, Tooltip, Sheet, DropdownMenu, HoverCard, AlertDialog, ContextMenu |
| **Navigation** | Tabs, Accordion, Breadcrumb, Pagination, NavigationMenu, Menubar, Toc (list or floating island) |
| **Layout** | Card, AspectRatio, Collapsible, ScrollArea, Separator, Resizable, Draggable (sortable lists, boards and grids) |
| **Data** | Avatar, Image (never shows the browser's broken image), Table, Carousel (slides moved by a motion-v spring, a gallery with UiImage in the indicators), Command (combobox/command palette), Calendar, RangeCalendar, CodeBlock (highlighted code, groups with a preview) |
| **Utility** | Button, Icon, Toggle, ToggleGroup |

## Key Files

- **Entry point:** `src/index.ts` - exports everything
- **Plugin init:** `src/plugin/create.ts` - the `createRosalanaApp` function
- **Color system:** `src/plugin/colors.ts` - CSS variable generation
- **Theme composable:** `src/composables/useTheme.ts` - dark mode with localStorage
- **Sandbox (WebGL):** `src/utils/sandbox/` - see [SANDBOX.md](src/utils/sandbox/SANDBOX.md) and [API.md](src/utils/sandbox/API.md)

## Component Conventions

- **Namespace:** Components prefixed with `Ui` or `Blocks` (e.g., `UiButton`, `BlocksLoginForm`)
- **Structure:** `components/Ui/{Name}/{Name}.vue` or `components/Blocks/{Name}/{Name}.vue`
- **Base:** Use `reka-ui` primitives for headless/accessible foundation
- **Styling:** `tailwind-variants` (tv) for variant management
- **Icons:** Iconify via the `iconify-icon` web component (SSR safe, loads icons from the Iconify API) - supports `mdi:home` or `mdi-home` format; apps register collections up front with the `icons` option of `createRosalanaApp` (their own SVG files through `createIconCollection()`)

### Ui Component Pattern

Each Ui component follows this structure:

```vue
<script setup lang="ts">
import type { ComponentProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { Component, useForwardProps } from "reka-ui"
import { tv, type VariantProps } from "tailwind-variants"

const componentStyles = tv({
  base: "...",
  variants: { ... },
  defaultVariants: { ... }
})

type ComponentVariants = VariantProps<typeof componentStyles>

interface Props extends ComponentProps {
  variant?: ComponentVariants["variant"]
  class?: HTMLAttributes["class"]
}

const props = defineProps<Props>()
const forwarded = useForwardProps(props)
</script>

<template>
  <Component
    data-slot="component-name"
    v-bind="forwarded"
    :class="[componentStyles({ variant }), props.class]"
  >
    <slot />
  </Component>
</template>
```

Key patterns:
- `data-slot` attribute for external styling hooks
- `useForwardProps` / `useForwardPropsEmits` for prop forwarding
- Accept `class` prop for custom styling
- Use `tv()` for variants with sensible defaults

### Texts, Locale and SSR

Every component must render the same on the server and in the browser, in the language the app sets.

- **Every user-facing text goes through `t()`**, including placeholders, empty states, button labels, `aria-label`s and `sr-only` texts. Never hard-code a string in a template or a default prop. Get `t` from `useLocale()`.
- **Add every new text to `src/plugin/messages.ts`** under a namespaced key (`table.search`, `dateInput.clear`), in **every** language there (`en` and `cs`). `messages.default` names the language every missing text falls back to. A text with a `{name}` placeholder gets its value through `t(key, { name })`. Plural forms are split by `|` in the language's `Intl.PluralRules` order (`one|other` in English, `one|few|many|other` in Czech) and picked by a `count` param.
- **Words that depend on a number** (outside the catalog) use the `plural(count, forms)` helper, which follows the app locale by itself, never a hand-made `count === 1 ? … : …`.
- **Anything that formats by language uses the app locale from `useLocale()`**: `Intl.*`, `toLocale*`, `@internationalized/date` and every reka-ui component with a `locale` prop (pass `:locale="locale"` explicitly). A component with its own `locale` prop passes it to `useLocale(() => props.locale)` as the override.
- **Never read the browser** to decide what to render: no `navigator.language`, no `Intl.DateTimeFormat().resolvedOptions()` defaults, no `Date.now()`, `new Date()` or `window`/`document` during render. The server has none of them and the hydration breaks. Do that only in `onMounted` or in event handlers, and render a server-safe state until then.
- **Dates go through `useDate()`**: moments stay in UTC (from the server, in state, back to the server) and turn into local time only to show them, in the app's time zone (`createRosalanaApp(..., { timeZone })`, `setTimeZone()`). Format with `useDate().format` / `diffForHumans`, convert for inputs with `toZoned` / `toUtc`, and take today and now from `useDate().today` / `now` (undefined on the server, known once mounted). Never `getLocalTimeZone()`, `today()` or `new Date()` for the current moment in a component.
- **Prop defaults that are texts** stay `undefined` and resolve in the component (`props.placeholder ?? t("colorPicker.placeholder")`), so an app can still pass `""` to hide a text.

The app sets the locale once at startup (`createRosalanaApp(..., { locale, messages })`, Laravel style codes like `cs_CZ` are fine) and changes it with `setLocale()`. Its own texts for the components go in `messages` or `setMessages()`. Locale code helpers (`normalizeLocale`, `localeLanguage`, `matchLocale`) are in `src/helpers/locale.ts`.

## Color Configuration

```typescript
colors: {
  // Simple - uses Tailwind palette
  primary: 'blue',

  // With shade and dark mode
  primary: {
    color: 'blue',
    default: '500 dark:600'  // blue-500 light, blue-600 dark
  },

  // Full semantic config
  primary: {
    color: 'blue',
    default: '500 dark:600',
    foreground: 'white',
    border: '200 dark:800'
  }
}
```

Semantic colors: `primary`, `secondary`, `muted`, `destructive`, `info`, `success`, `warning`, `theme` (background/foreground).

> [! Important]
> For muted text color use `text-theme` instead of `text-muted` or `text-muted-foreground`. `text-theme` means the middle color of the gray scale, adapting to light/dark mode automatically.

## Tech Stack

- **Vue 3** with Composition API
- **Tailwind CSS v4** with `@theme` syntax
- **reka-ui** for headless component primitives
- **tailwind-variants** for component variants
- **motion-v** for spring-based micro-animations
- **Inertia.js** for page props (peer dependency)
- **Axios** for HTTP requests

## Build Output

- ES Module: `dist/index.es.js`
- TypeScript declarations included
- CSS: Import `@rosalana/ui/tailwind.css` in consuming apps

## Workbench

The workbench is the complete, page-based documentation and interactive development environment for the library. It includes a home page, installation/design/integration guides, categorized Ui primitives and Blocks, composables, helpers, the local Vite plugin and Sandbox exports. Navigation is split into Guides, Components, Blocks, Composables and Helpers; SideNav shows only the current section.

```bash
npm run workbench            # http://localhost:4000
npm run workbench:build      # Static documentation build
npm run workbench:typecheck  # Library + documentation TypeScript
npm run workbench:check      # Public API and content coverage
```

### Documentation structure

- `workbench/content/components/{Name}.ts`: one readable authored article per component family.
- `workbench/content/guides/` and `workbench/content/tools/`: one file per guide or tool article.
- `workbench/examples/{Page}/{Example}.vue`: runnable examples, one file each, listed in the page's article.
- `workbench/docs/registry.ts`: categories, pages and public export coverage.
- `workbench/docs/search.ts`: global Command search (click or ⌘K / Ctrl+K); name matches must always precede content matches.
- `workbench/tooling/catalog.ts`: generates API references from source types and public entry points.
- `workbench/components/`: shared documentation layout, code, preview and API presentation.

Use actual Rosalana UI components for the documentation interface wherever appropriate. Keep layout CSS and syntax colors workbench-only; use the library semantic tokens for the surrounding UI. Do not create a competing button/input/card design system.

### Adding Examples

Every example is one self-contained SFC in `workbench/examples/{Page}/{Example}.vue`. The page renders the file as the live preview and shows the whole file (with its `<script setup>`) as the code, so it must be complete, copy-paste ready app code that imports only from `@rosalana/ui` (and `vue`, `@inertiajs/vue3`, …). When the preview has to simulate something the docs can't run (a request, an Inertia visit, a form submit), the real code goes into `{Example}.code.vue` next to it and the Code tab shows that file instead. When the real code spans more files (a layout and a page), put them in an `{Example}.code/` folder by their path in the app (`Layouts/AppLayout.vue`); each file gets its own tab.

The page's article (`workbench/content/components/{Name}.ts` or `workbench/content/tools/{name}.ts`) lists the examples (`file`, `title`, `description`, `preview: "center" | "fill" | "flush"`, `overflow`) and holds the prose: the Usage text and `sections` that explain how the component works in more detail. A page shows Usage, the sections, the examples and the generated API reference. Every preview is centered by default and has a Reset button that mounts the example again.

What examples must do:
- Show exactly the behavior of the component, in all its variants and sizes (`workbench:check` enforces every `variant`/`size` value), and its important props, slots and states.
- Never add functionality beyond what the component does.
- Show interaction with other components when it matters (a Label with an Input, toasts next to a dock).
- Be prepared demos of real use cases, not playgrounds where the reader simulates the use case by hand.
- Use a generic SaaS context (workspaces, projects, team members, billing, settings, reports). Never a specific domain such as tournaments, matches or teams of players.
- Keep live state readouts inside the example they belong to — never a separate "State" example.
- Prefer fewer, meaningful examples over one per prop.

### Component Status

Every Ui component has an implementation status tracked in `workbench/componentStatus.ts`. Component pages and catalog cards show the implementation status. All previews remain live regardless of status; the status is informational in the workbench.

| Status | Dot | Meaning |
|--------|-----|---------|
| **Done** | 🟢 green | Fully implemented according to Rosalana UI standards. Safe to use in any app. |
| **Known issue** | 🟠 orange | Usable, but a problem was found (look, behavior, a bug, anything) and waits for a fix (`WITH_ISSUES`). Not deprecated. Warn the developer and check the affected part before relying on it. |
| **Not implemented** | hollow dot | Copied from shadcn/reka-ui without Rosalana styling. **Do not use.** If a developer asks to use this component, block the request and explain it must be implemented to standard first. |
| **Deprecated** | 🔴 red | Still exported but on its way out (`DEPRECATED`). Works for any page id, composables and helpers included, and wins over the other lists. **Do not use it in new code.** |

When you finish implementing a component to Rosalana standards, add its name to the `DONE` array in `workbench/componentStatus.ts`. Remove it from `WITH_ISSUES` if it was there. When you find a problem in a finished component that you don't fix right away, move it from `DONE` to `WITH_ISSUES`, an object keyed by the component with a message about the problem (shown on the page under the warning; `""` adds nothing).

## Using the Package Locally

Apps link a local checkout with `"@rosalana/ui": "file:../../Rosalana/ui"` while `npm run dev` rebuilds `dist`. The link brings this repo's own `node_modules`, Vue included, which breaks SSR with `Cannot read properties of null (reading 'ce')`. Apps add the `@rosalana/ui/local` Vite plugin (`src/local/index.ts`) to share their Vue with it:

```ts
import rosalanaLocal from "@rosalana/ui/local";

export default defineConfig({ plugins: [rosalanaLocal(), /* ... */] });
```

It finds the Vue-based dependencies on its own and does nothing once the package is installed from the registry, so it can stay in the config.

## Common Tasks

```bash
npm run build    # Build library
npm run dev      # Development mode
```

When adding components, follow existing patterns in `components/Ui/Button/` as reference.

## Adding New Components

### Adding Ui Component

1. Create folder: `components/Ui/{Name}/`
2. Create component file(s): `{Name}.vue`, `{SubComponent}.vue`
3. Export in `components/index.ts`:
   ```typescript
   export { default as Ui{Name} } from "./Ui/{Name}/{Name}.vue";
   ```

### Adding Block Component

1. Create folder: `components/Blocks/{Name}/`
2. Import and compose Ui components
3. Export in `components/index.ts`
4. The export name has to describe the block clearly:
   ```typescript
   export { default as Ui{Name} } from "./Blocks/{Name}/{Name}.vue";
   ```

## Usage Example

```vue
<script setup>
import {
  UiDialog,
  UiDialogContent,
  UiDialogHeader,
  UiDialogTitle,
  UiButton,
  UiInput,
  UiLabel
} from '@rosalana/ui'
</script>

<template>
  <UiDialog>
    <UiDialogTrigger as-child>
      <UiButton>Open</UiButton>
    </UiDialogTrigger>
    <UiDialogContent>
      <UiDialogHeader>
        <UiDialogTitle>Edit Profile</UiDialogTitle>
      </UiDialogHeader>
      <div class="grid gap-4">
        <UiLabel for="name">Name</UiLabel>
        <UiInput id="name" v-model="name" />
      </div>
    </UiDialogContent>
  </UiDialog>
</template>
```
