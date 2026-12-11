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

/*
 * The room a message leaves, or the status takes, opens and closes on the spring of CHAT_POP, just
 * critically damped: as fast as the messages slide up as one comes, without a bounce that would
 * shake every message above. Sampled for the browser, which plays it in step with CSS.
 */
const SETTLE_MS = 460;
const settle = (time: number) => 1 - (1 + 20 * time) * Math.exp(-20 * time);

export const CHAT_SETTLE = {
  duration: SETTLE_MS,
  easing: `linear(${Array.from({ length: 24 }, (_, step) => {
    const at = step / 23;
    return `${Math.round(settle((at * SETTLE_MS) / 1000) * 1000) / 1000} ${Math.round(at * 1000) / 10}%`;
  }).join(", ")}, 1)`,
};
