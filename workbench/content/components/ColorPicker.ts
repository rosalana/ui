import { section, type ComponentArticle } from "../schema";

export default {
  category: "Data display",
  description: "Pick a color by eye on a saturation and brightness area with hue and opacity sliders.",
  guidance:
    "Bind a CSS color string to v-model and choose the emitted format with format. The picker is a panel without a popover; in a form field use UiColorInput, which opens it.",
  sections: [
    section(
      "model",
      "The model",
      "The model is a CSS color string in any supported format (hex, rgb, hsl, oklch) on the way in. Once the user picks a color it is written in format, hex by default. The area sets saturation and brightness, the sliders the hue and the opacity; a translucent color goes out with its alpha (#rrggbbaa, rgba(), hsla(), oklch(… / a)). The hue is kept inside the picker, so dragging to black, white or a gray and back doesn't lose it.",
    ),
    section(
      "alpha",
      "Opacity",
      "Set :alpha=\"false\" to drop the opacity slider when a color has to stay solid, a label or a brand color. Every picked color is then opaque.",
    ),
    section(
      "presets",
      "Presets",
      "presets puts colors to pick with one click under the sliders. Write them as any CSS color or as a Tailwind color: blue means blue-500, blue-300 a given shade. They only make writing them easier: a picked preset goes to the model in format like any other color, so the app never sees the name. The preset of the current color is ringed. Set :spectrum=\"false\" to drop the area and the sliders and pick only from the presets.",
      `const labels = ["slate", "red", "amber", "green", "blue", "#a855f7"];
// <UiColorPicker v-model="color" :presets="labels" :spectrum="false" />`,
    ),
    section(
      "use",
      "In a field",
      "To edit a color in a form use UiColorInput: a field with a preview of the color and its value, which opens this picker in a popover.",
    ),
  ],
  examples: [
    { file: "Basic", title: "Basic", description: "A workspace accent picked by eye, with a live preview." },
    { file: "Presets", title: "Presets", description: "Brand colors under the sliders, written as Tailwind names and hex." },
    { file: "PresetsOnly", title: "Only presets", description: ":spectrum=\"false\" leaves only the presets, for a fixed set of label colors." },
    { file: "Opaque", title: "Opaque colors", description: ":alpha=\"false\" hides the opacity slider; format writes the color as rgb." },
  ],
} satisfies ComponentArticle;
