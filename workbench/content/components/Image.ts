import { section, type ComponentArticle } from "../schema";

export default {
  category: "Data display",
  description: "An image that is always safe to show, with a loading state and a fallback.",
  guidance:
    "Use UiImage in place of <img> for every address you don't have under control: uploads, links, data from an API. Both the loading and the fallback are built in: the place pulses while the image loads, and an icon takes it when the image fails or there is no src. The broken image of the browser never shows.",
  sections: [
    section(
      "size",
      "Size and shape",
      "Style it like an <img>: the size, aspect-video, rounded-xl, object-contain or object-top all go in class, and the size and shape are the same for the image, the loading and the fallback. Set aspect-* or both width and height to keep the page from jumping once the image is there. Without them the image has its natural height and an empty one is 16:9. It is cropped to its box (object-cover) unless you say otherwise. Other attributes, like loading=\"lazy\", srcset or sizes, go on the <img> inside.",
      `<UiImage :src="project.cover" :alt="project.name" loading="lazy" class="aspect-video rounded-xl" />`,
      "vue-html",
    ),
    section(
      "fallback",
      "When there is no image",
      "fallback-src is another image to try first. Then comes the icon, which adapts to the size of the image. The fallback slot replaces it: UiImageFallback has another icon or a text under it, or put anything of your own there. @error comes once nothing could be loaded. A new src always starts over.",
      `<UiImage :src="invoice.preview" alt="Invoice preview">
  <template #fallback>
    <UiImageFallback icon="lucide:file-text">No preview</UiImageFallback>
  </template>
</UiImage>`,
      "vue-html",
    ),
    section(
      "loading",
      "While it loads",
      "Nothing to set up, the place of the image pulses until it's there and the image fades in. The loading slot replaces the pulsing, just put a spinner or a text in it. An image that has already loaded once shows right away.",
      `<UiImage :src="report.preview" alt="Preview of the report" class="aspect-video">
  <template #loading>
    <UiIcon name="lucide:loader" class="size-6 animate-spin" />
  </template>
</UiImage>`,
      "vue-html",
    ),
    section(
      "accessibility",
      "Alternative text",
      "alt is required and the fallback keeps it, so a screen reader hears what the image was about either way. Pass alt=\"\" for a decoration. For people use UiAvatar, which falls back to their initials.",
    ),
  ],
  examples: [
    {
      file: "Basic",
      title: "Available, broken and missing",
      description: "All three keep the same place.",
      preview: "fill",
    },
    { file: "Sizes", title: "Any size", description: "The fallback icon follows the size of the image." },
    { file: "Fit", title: "Crop and shape", description: "object-* and rounded classes work as on an <img>." },
    {
      file: "Fallback",
      title: "Your own fallback",
      description: "Another image, a different icon with a text, and custom content.",
      preview: "fill",
    },
    {
      file: "Loading",
      title: "Loading",
      description: "Pulses by itself. The second image has a spinner in the loading slot instead.",
    },
  ],
} satisfies ComponentArticle;
