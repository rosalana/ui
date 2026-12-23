import { section, type ComponentArticle } from "../schema";

export default {
  category: "Feedback",
  description: "A small indicator pinned to a corner of another element.",
  guidance:
    "Wrap the element in UiChip; the chip sits on its corner. Without text it is a dot (online, new), with text it grows into a pill (an unread count). Give the wrapped control an accessible name that includes the state, the chip itself is only visual.",
  sections: [
    section(
      "content",
      "Text and visibility",
      "text sets the content; with max a number above it shows as max+, e.g. 99+. The content slot replaces the text with your own markup. show hides or shows the chip with a spring animation, so bind it to the state it represents, such as unread > 0. pulse adds a soft ring to draw attention.",
    ),
    section(
      "placement",
      "Position",
      "position picks the corner. By default the chip is centered on the corner of a box, such as a button. Round elements have nothing in that corner, so set inset for them: the chip then sits exactly on the edge of the circle, whatever its size.",
    ),
    section(
      "colors",
      "Color and ring",
      "color takes any Tailwind palette color, the same as UiTag (blue by default). The ring around the chip takes the color of the surface behind the element, so it looks cut out on any background. The color is read by useColorBehind when the chip mounts, when it shows again and when the theme changes.",
    ),
  ],
  examples: [
    { file: "Positions", title: "Positions and inset", description:
      "The four corners of a button, and with inset the edge of a round avatar." },
    { file: "Surfaces", title: "On any surface", description:
      "The ring matches the background the avatar sits on." },
    { file: "Colors", title: "Colors", description:
      "Pick any Tailwind palette color name." },
    { file: "Sizes", title: "Sizes" },
    { file: "Notifications", title: "Notifications", description:
      "A capped unread count that hides when read, and a pulsing live dot." },
  ],
} satisfies ComponentArticle;
