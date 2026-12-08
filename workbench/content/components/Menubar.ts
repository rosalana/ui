import { section, type ComponentArticle } from "../schema";

export default {
  category: "Navigation",
  description: "A horizontal application menu with nested commands.",
  guidance:
    "Put one UiMenubarMenu per top-level menu inside UiMenubar, each with a UiMenubarTrigger and UiMenubarContent. Group commands by task and show shortcuts where they exist.",
  sections: [
    section(
      "behavior",
      "How a menubar behaves",
      "The menubar acts as one control: once a menu is open, hovering or pressing the arrow keys moves to the neighbouring menu. Its menus take the same items as UiDropdownMenu.",
    ),
  ],
  examples: [
    {
      file: "Basic",
      title: "Application menu",
      description: "Menus with icons, shortcuts, a disabled item and a destructive one.",
    },
    {
      file: "Choices",
      title: "Checkbox, radio and submenu",
      description: "Toggles and a density choice in View, a submenu in Share.",
    },
  ],
} satisfies ComponentArticle;
