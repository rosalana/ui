import { section, type ComponentArticle } from "../schema";

export default {
  category: "Overlays",
  description: "A dialog panel entering from an edge of the viewport.",
  guidance:
    "Use Title and Description just as in Dialog. Pick the edge with the side prop of Content: right (default), left, top or bottom.",
  sections: [
    section(
      "anatomy",
      "How a sheet is put together",
      "A sheet is a modal like UiDialog, with the same Trigger, Close, Title and Description parts and the same overlay, but it slides in from an edge of the screen as a floating panel. UiSheetContent stacks its children with a gap and has a close button in the corner (hide-close-button removes it). UiSheetHeader groups the title and description, UiSheetFooter holds the actions at the bottom. Always include a UiSheetTitle, screen readers announce the sheet by it.",
    ),
    section(
      "sides",
      "Choosing the side",
      "right and left make a full-height side panel of up to max-w-sm, good for details, navigation and forms. top and bottom span the width of the screen and take the height of their content, good for short messages and quick actions. Pass a class to change the width, e.g. sm:max-w-md.",
    ),
    section(
      "scroll",
      "Long content",
      "Content taller than the screen scrolls inside the sheet. UiSheetFooter sticks to the bottom edge while the rest scrolls, so the actions stay in reach.",
    ),
    section(
      "state",
      "Opening and closing from code",
      "Bind v-model:open to close the sheet after the work inside it finished, e.g. after a form was saved.",
    ),
  ],
  examples: [
    {
      file: "Sides",
      title: "Sides",
      description:
        "All four edges, each with the content it fits: match details, navigation, an announcement and quick actions. Items inside UiSheetClose close the sheet when picked.",
    },
    {
      file: "EditProfile",
      title: "Edit form",
      description:
        "A form in a side panel. The footer keeps Cancel and Save visible and the sheet closes when saving finishes.",
    },
  ],
} satisfies ComponentArticle;
