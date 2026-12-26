import { section, type ComponentArticle } from "../schema";

export default {
  category: "Layout",
  description: "A scrollable viewport with consistent scrollbars.",
  guidance:
    "Constrain the height or width of the viewport. Preserve normal keyboard scrolling and avoid unnecessary nested scroll regions.",
  sections: [
    section(
      "size",
      "Constrain the size",
      "The area only scrolls when its own height or width is limited, e.g. with h-56 or max-w-sm. Use viewportClass to style the inner viewport.",
    ),
    section(
      "scrollbars",
      "Scrollbars",
      "Both scrollbars are included. They stay hidden, show while the content scrolls and go away again shortly after. Set type to hover, auto or always to see them more often, or none to never see them; the area scrolls all the same and its fading edges tell there is more. scrollHideDelay changes how long they stay.",
    ),
    section(
      "fade",
      "Fading edges",
      "An edge fades out while there is more content behind it, so it is clear the area still scrolls. The fade goes away at the end of the content and never shows when everything fits. Turn it off with viewport-class=\"[mask-image:none]\".",
    ),
  ],
  examples: [
    {
      file: "Vertical",
      title: "Vertical list",
      description: "A fixed-height list that scrolls.",
    },
    {
      file: "Horizontal",
      title: "Horizontal",
      description: "Wide content scrolls sideways when it uses w-max. Its scrollbar never shows, the fading edge is enough.",
      preview: "fill",
    },
  ],
} satisfies ComponentArticle;
