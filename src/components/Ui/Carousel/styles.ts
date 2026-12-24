import { tv } from "tailwind-variants";

/** Previous, next and the slideshow toggle. In the overlay they take their place over the slides. */
export const carouselButton = tv({
  base: [
    "pointer-events-auto rounded-full",
    // Still focusable at the end, so the keyboard doesn't lose its place
    "aria-disabled:cursor-default aria-disabled:opacity-40 aria-disabled:active:scale-100",
    "in-data-[slot=carousel-overlay]:absolute",
  ],
  variants: {
    place: {
      previous: "",
      next: "",
      toggle: "in-data-[slot=carousel-overlay]:right-3 in-data-[slot=carousel-overlay]:bottom-3",
    },
    orientation: { horizontal: "", vertical: "" },
  },
  compoundVariants: [
    {
      place: "previous",
      orientation: "horizontal",
      class:
        "in-data-[slot=carousel-overlay]:start-3 in-data-[slot=carousel-overlay]:top-1/2 in-data-[slot=carousel-overlay]:-translate-y-1/2",
    },
    {
      place: "next",
      orientation: "horizontal",
      class:
        "in-data-[slot=carousel-overlay]:end-3 in-data-[slot=carousel-overlay]:top-1/2 in-data-[slot=carousel-overlay]:-translate-y-1/2",
    },
    {
      place: "previous",
      orientation: "vertical",
      class:
        "in-data-[slot=carousel-overlay]:top-3 in-data-[slot=carousel-overlay]:left-1/2 in-data-[slot=carousel-overlay]:-translate-x-1/2",
    },
    {
      place: "next",
      orientation: "vertical",
      class:
        "in-data-[slot=carousel-overlay]:bottom-3 in-data-[slot=carousel-overlay]:left-1/2 in-data-[slot=carousel-overlay]:-translate-x-1/2",
    },
  ],
});
