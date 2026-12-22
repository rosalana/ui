import { section, type ComponentArticle } from "../schema";

export default {
  category: "Actions",
  description: "A pressable control with a persistent on/off state.",
  guidance:
    "Use a toggle for a setting that stays on until it is pressed again, like bold text or watching a project. Bind a boolean with v-model, or let it manage itself with default-value. Label icon-only toggles with aria-label. For a set of related choices use UiToggleGroup.",
  sections: [
    section(
      "state",
      "Pressed state",
      "The toggle sets data-state to on or off, which the variants style: the default variant fills with the primary color when pressed, outline and ghost keep their hover look. v-model binds the pressed boolean, update:modelValue reports every press, and default-value starts an uncontrolled toggle pressed.",
      `<UiToggle v-model="watching">Watch</UiToggle>`,
      "vue-html",
    ),
    section(
      "tooltip",
      "Tooltip",
      "tooltip shows a short hint on hover and keyboard focus, tooltip-variant sets its color. It is an extra for people who see it, an icon-only toggle still needs aria-label. A disabled toggle shows none.",
    ),
  ],
  examples: [
    {
      file: "Variants",
      title: "Variants",
      description: "All variants shown pressed. Each uses the color of the button variant of the same name.",
    },
    { file: "Sizes", title: "Sizes", description: "The same sizes as UiButton, including two icon sizes." },
    {
      file: "Bookmark",
      title: "Watch a project",
      description: "An icon toggle whose icon and text follow the state.",
    },
    {
      file: "Formatting",
      title: "Text formatting",
      description: "Independent toggles that each switch one style.",
    },
    {
      file: "Tooltip",
      title: "Tooltip",
      description: "The hint follows the state of the toggle.",
    },
    { file: "Disabled", title: "Disabled" },
  ],
} satisfies ComponentArticle;
