import { section, type ComponentArticle } from "../schema";

export default {
  category: "Forms",
  description: "A color field with a preview that types a value or opens a color picker.",
  guidance:
    "Bind a CSS color string with v-model and pair it with a UiLabel through id. Type a color into the field, or open the UiColorPicker from the color preview or the swatch book button.",
  sections: [
    section(
      "presets",
      "Presets",
      "A preset can be written in any format (hex, rgb, hsl, oklch) or as a Tailwind color name (blue is blue-500). It is only a way to write it: a picked preset goes to the model in format, so the app gets \"#2b7fff\", never \"blue\".",
      `<UiColorInput
  v-model="color"
  :presets="['indigo', 'violet-500', '#ec4899', 'rgb(249, 115, 22)', 'oklch(0.7 0.17 162)']"
/>`,
      "vue-html",
    ),
  ],
  examples: [
    { file: "Formats", title: "Formats", description: "A field with a UiLabel for each format: hex, rgb, hsl and oklch." },
    {
      file: "Presets",
      title: "Presets",
      description: "Presets in mixed formats next to the full picker, and label colors picked only from presets.",
    },
    {
      file: "Options",
      title: "Options and states",
      description: ":manual=\"false\" picks only from the popover, :alpha=\"false\" keeps colors opaque, :spectrum=\"false\" leaves only the presets, show-clear empties the field, then the destructive variant and a disabled field.",
    },
    { file: "Label", title: "New label", description: "A form that creates a project label with a name and a color from presets." },
  ],
} satisfies ComponentArticle;
