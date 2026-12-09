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
      "use",
      "In a field",
      "To edit a color in a form use UiColorInput: a field with a preview of the color and its value, which opens this picker in a popover.",
    ),
  ],
  examples: [
    { file: "Basic", title: "Basic", description: "A workspace accent picked by eye, with a live preview." },
    { file: "Opaque", title: "Opaque colors", description: ":alpha=\"false\" hides the opacity slider; format writes the color as rgb." },
  ],
} satisfies ComponentArticle;
