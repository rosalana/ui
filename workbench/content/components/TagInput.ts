import { section, type ComponentArticle } from "../schema";

export default {
  category: "Forms",
  description: "A field that turns typed, pasted or suggested values into tags.",
  guidance:
    "Bind an array of strings with v-model and compose the field from its parts: a UiTagInputItem for every tag, UiTagInputInput to type, and UiTagInputContent with options when there are values to suggest.",
  sections: [
    section(
      "adding",
      "Adding tags",
      "Enter, a comma, a semicolon or a new line (and delimiter, if set) turn the typed text into a tag, and a pasted list becomes many tags at once. Every value is checked first: max, duplicates (Design and design are one tag), strict and validate. A rejected value stays in the input to fix, the field shakes and the invalid event says why. With suggestions open, Enter picks the highlighted option.",
    ),
  ],
  examples: [
    { file: "Basic", title: "Basic", description: "Free tags typed into the field; Backspace picks the last tag and removes it." },
    {
      file: "Colors",
      title: "Colors and fixed tags",
      description: "color gives each tag its own Tailwind color, :deletable=\"false\" keeps a tag that can't be removed.",
    },
    {
      file: "Suggestions",
      title: "Suggestions",
      description: "Options to pick while typing; strict allows only the options and matches typed text to them.",
      overflow: true,
    },
    {
      file: "Validation",
      title: "Validation and limits",
      description: "validate checks every value, max limits the count and the invalid event explains a rejected one.",
    },
    {
      file: "Remote",
      title: "Server search",
      description: "v-model:search drives a request, :filter=\"false\" shows the results as they come and loading the state between.",
      overflow: true,
    },
    {
      file: "Invite",
      title: "Invite people",
      description: "Colleagues suggested, anyone else invited by e-mail, guests marked in amber.",
      overflow: true,
    },
  ],
} satisfies ComponentArticle;
