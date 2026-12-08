import { defineConfig } from "vite";
import { documentationCatalog } from "./tooling/catalog";
import vue from "@vitejs/plugin-vue";
import tailwindcss from "@tailwindcss/vite";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  root: __dirname,
  cacheDir: path.resolve(__dirname, "../node_modules/.vite-workbench"),
  // UiCodeBlock imports Shiki lazily and Shiki imports every language lazily. Left to discovery,
  // Vite re-optimizes on the first code block and the language chunks fail with 504 (Outdated
  // Optimize Dep), so the code stays plain. Pre-bundled up front, all of them exist from the start.
  optimizeDeps: {
    include: ["vue", "@inertiajs/vue3", "reka-ui", "motion-v", "shiki", "shiki/engine/javascript"],
  },
  plugins: [
    documentationCatalog(path.resolve(__dirname, "..")),
    // iconify-icon is a web component, not a Vue component
    vue({ template: { compilerOptions: { isCustomElement: (tag) => tag === "iconify-icon" } } }),
    tailwindcss(),
  ],
  resolve: {
    dedupe: ["vue"],
    alias: [
      // The more specific entry first, or it would resolve under src/index.ts.
      {
        find: "@rosalana/ui/helpers",
        replacement: path.resolve(__dirname, "../src/helpers/index.ts"),
      },
      { find: "@rosalana/ui", replacement: path.resolve(__dirname, "../src/index.ts") },
      { find: "workbench", replacement: path.resolve(__dirname, "../workbench") },
    ],
  },
  build: {
    rollupOptions: {
      input: {
        documentation: path.resolve(__dirname, "index.html"),
        preview: path.resolve(__dirname, "preview.html"),
      },
    },
  },
  server: {
    port: 4000,
    open: true,
  },
});
