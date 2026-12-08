import { section, type ComponentArticle } from "../schema";

export default {
  category: "Layout",
  description: "Keep content at a fixed width-to-height ratio.",
  guidance:
    "Set a numeric ratio such as 16 / 9. Images still need object-cover and meaningful alt text.",
  examples: [
    {
      file: "Ratios",
      title: "Ratios",
      description: "The same photo in three ratios, object-cover crops it to fill each box.",
    },
    {
      file: "Cover",
      title: "Card cover",
      description: "A cover image that keeps its shape at any card width.",
    },
  ],
} satisfies ComponentArticle;
