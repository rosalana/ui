import { section, type ComponentArticle } from "../schema";

export default {
  category: "Layout",
  description: "Shows and hides one region of content, with a soft height animation.",
  guidance:
    "Put a UiCollapsibleTrigger and a UiCollapsibleContent inside UiCollapsible. Use it for one region that opens on demand; for a list of panels use Accordion.",
  sections: [
    section(
      "trigger",
      "Two kinds of trigger",
      "On its own, UiCollapsibleTrigger draws a label with a chevron that turns as the region opens (chevron=\"false\" leaves it out). With as-child it becomes the element inside, usually a UiButton, which keeps its own look. A collapsible can have several triggers, e.g. an icon in the header and a Show more button at the bottom.",
    ),
    section(
      "state",
      "Open state",
      "UiCollapsible keeps its own state. default-open starts it expanded, v-model:open controls it, and the default slot hands over { open } to change a label without a ref. disabled keeps it shut. Closed content is unmounted; unmount-on-hide=\"false\" keeps it in the DOM, hidden, so the browser can still find its text.",
    ),
    section(
      "content",
      "Content and animation",
      "UiCollapsibleContent opens its height on a spring and fades the content in, and closes the same way before it unmounts. The content is clipped with a little room around it, so focus rings and the soft shadows of a Switch or a Button are never cut, and the layout doesn't move by it. Its class goes on an inner wrapper, so padding and gaps open together with the content instead of jumping. The animation is turned off for prefers-reduced-motion.",
    ),
  ],
  examples: [
    {
      file: "Basic",
      title: "Show more",
      description:
        "The people in a meeting: the first two are always visible, everyone else opens from the header icon or the button at the bottom. Both labels follow { open } from the default slot, without a v-model.",
    },
    {
      file: "Settings",
      title: "Advanced settings",
      description: "Without as-child the trigger draws its own label with a turning chevron, here hiding the less common options of a form.",
    },
    {
      file: "Navigation",
      title: "Navigation groups",
      description: "One collapsible per group: one opens at the start, one stays disabled.",
    },
  ],
} satisfies ComponentArticle;
