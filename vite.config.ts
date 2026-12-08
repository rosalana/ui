import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import path from "node:path";
import { fileURLToPath } from "node:url";
import pkg from "./package.json";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Dependencies are installed by npm alongside the package, so keep them out of the bundle
const externals = [
  ...Object.keys(pkg.dependencies),
  ...Object.keys(pkg.peerDependencies),
];

export default defineConfig({
  plugins: [
    // iconify-icon is a web component, not a Vue component
    vue({ template: { compilerOptions: { isCustomElement: (tag) => tag === "iconify-icon" } } }),
  ],
  build: {
    lib: {
      entry: {
        index: path.resolve(__dirname, "src/index.ts"),
        helpers: path.resolve(__dirname, "src/helpers/index.ts"),
        // Vite plugin for apps linking the package locally, runs in Node
        local: path.resolve(__dirname, "src/local/index.ts"),
      },
      formats: ["es"],
      fileName: (_format, entryName) => `${entryName}.es.js`,
    },
    rollupOptions: {
      external: (id) =>
        id.startsWith("node:") ||
        externals.some((dep) => id === dep || id.startsWith(`${dep}/`)),
      output: {
        globals: {
          vue: "Vue",
          "@inertiajs/vue3": "InertiaVue3",
        },
      },
    },
    emptyOutDir: false,
  },
});
