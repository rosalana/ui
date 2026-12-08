import { tv } from "tailwind-variants";

/**
 * Page buttons: off like the ghost UiButton, the current page like the primary one, as in UiToggleGroup.
 * The primary background of the current page is a separate indicator that slides between the pages.
 */
export const paginationButton = tv({
  base: [
    "relative isolate cursor-pointer inline-flex h-9 min-w-9 items-center justify-center px-2.5",
    "whitespace-nowrap text-sm font-medium tabular-nums",
    "rounded-lg border border-transparent text-foreground",
    "transition-all duration-200 ease-out",
    "hover:bg-muted hover:border-border/40",
    "disabled:pointer-events-none disabled:opacity-50",
    "outline-none focus-visible:ring-2 focus-visible:ring-ring/30 focus-visible:ring-offset-2 focus-visible:ring-offset-background",
    "active:scale-[0.97]",
  ],
  variants: {
    selected: {
      true: "text-primary-foreground hover:bg-transparent hover:border-transparent",
    },
  },
});
