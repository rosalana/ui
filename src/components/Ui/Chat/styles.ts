import { tv } from "tailwind-variants";

/** The colored surface of a bubble, shared by the content, the typing dots and the reactions. */
export const chatSurface = tv({
  base: "relative rounded-2xl text-sm transition-[border-radius] duration-200",
  variants: {
    variant: {
      default: "bg-primary text-primary-foreground shadow-[0_2px_8px_-3px] shadow-primary/40",
      secondary: "bg-secondary text-secondary-foreground shadow-[0_2px_8px_-3px] shadow-secondary/40",
      outline: "border border-border bg-background text-foreground shadow-[0_2px_8px_-3px] shadow-muted/40",
      destructive: [
        "border border-destructive-200 bg-destructive-50 text-destructive",
        "dark:border-destructive-800 dark:bg-destructive-950",
      ],
    },
    joined: {
      start: [
        "group-[[data-slot=chat-message-bubble]:not([data-motion-pop-id])~*]/bubble:rounded-tl-md",
        "group-has-[~[data-slot=chat-message-bubble]:not([data-motion-pop-id])]/bubble:rounded-bl-md",
      ],
      end: [
        "group-[[data-slot=chat-message-bubble]:not([data-motion-pop-id])~*]/bubble:rounded-tr-md",
        "group-has-[~[data-slot=chat-message-bubble]:not([data-motion-pop-id])]/bubble:rounded-br-md",
      ],
    },
  },
});

/** Shared by the bubble entering and the typing dots turning into the content. */
export const CHAT_POP = { type: "spring", stiffness: 400, damping: 25 } as const;
