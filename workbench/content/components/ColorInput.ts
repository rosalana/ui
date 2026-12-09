import { section, type ComponentArticle } from "../schema";

export default {
  category: "Forms",
  description: "A color field with a preview that types a value or opens a color picker.",
  guidance:
    "Bind a CSS color string with v-model and pair it with a UiLabel through id. Type a color into the field, or open the UiColorPicker from the swatch or the palette button.",
  sections: [
    section(
      "model",
      "The model",
      "The v-model is a CSS color string, or null while the field is empty. Any supported format (hex, rgb, hsl, oklch) is read on the way in and shown in format; a color the user picks or types is written in format, hex by default. alpha, presets and spectrum pass on to the picker (see UiColorPicker); with :spectrum=\"false\" a pick from the presets also closes the popover.",
      `const color = ref<string | null>("#6366f1");
// <UiColorInput v-model="color" format="oklch" />`,
    ),
    section(
      "popover",
      "Typing and picking",
      "The value can be typed straight into the field and is taken on Enter or when the field loses focus; a hex without its # is understood too, and text that isn't a color falls back to the last valid one. An emptied field clears the value. The swatch at the start and the swatch book button at the end open a UiColorPicker in a popover. Set :manual=\"false\" to turn the whole field into a trigger that only picks from the popover.",
    ),
    section(
      "form",
      "Native forms",
      "With name the input sends its value in format with a native form submit. With Inertia, bind the same string to useForm.",
    ),
  ],
  examples: [
    { file: "Basic", title: "Basic", description: "A workspace color with a UiLabel and a live preview." },
    { file: "Formats", title: "Formats", description: "hex, rgb, hsl and oklch." },
    {
      file: "Options",
      title: "Picking and clearing",
      description: ":manual=\"false\" picks only from the popover, :alpha=\"false\" keeps colors opaque and show-clear empties the field.",
    },
    { file: "Presets", title: "Presets", description: "Label colors picked only from presets, and presets next to the full picker." },
    { file: "States", title: "Invalid and disabled", description: "The destructive variant for a missing required color, and a disabled field." },
  ],
} satisfies ComponentArticle;
