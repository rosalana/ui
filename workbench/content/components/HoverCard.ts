import { section, type ComponentArticle } from "../schema";

export default {
  category: "Overlays",
  description: "A preview of what a link or a name points to, on hover or focus.",
  guidance:
    "Wrap the link in UiHoverCardTrigger as-child and put the preview in UiHoverCardContent. Keep it a preview: anything required must be reachable without hovering, because touch devices can't hover.",
  sections: [
    section(
      "vs",
      "Hover card, tooltip or popover",
      "A Tooltip is a one-line hint for a control. A HoverCard is a richer preview of a profile, a team or a place, opened by hovering or focusing its trigger. A Popover opens on click, for content the user works with.",
    ),
    section(
      "flow",
      "Moving from card to card",
      "A card opens after open-delay (300 ms) so it doesn't flash when the pointer only passes by, and stays for close-delay (200 ms) so the pointer can move into it. Once one card is open, the next one opens at once and the previous one gives way, so sweeping across a row of avatars or names flows from card to card. A moment after the last card closes, the delay is back.",
    ),
    section(
      "content",
      "Content",
      "The card is 18rem wide with padding; change it with class. For a picture that runs to the edges, set p-0 and pad the text yourself. Buttons and links inside work, the pointer can move into the card.",
    ),
  ],
  examples: [
    { file: "Mention", title: "A mention", description: "Hover @marta in a comment for a short profile." },
    { file: "Team", title: "Team members", description: "Sweep across the avatars: once a card is open, the next one opens at once." },
    { file: "Link", title: "A place preview", description: "A picture running to the card's edges with p-0." },
  ],
} satisfies ComponentArticle;
