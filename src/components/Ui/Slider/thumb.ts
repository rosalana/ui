import { tv } from "tailwind-variants";

/** Shared thumb of UiSlider and every control that moves a thumb the same way (UiColorPicker). */

/** Pointer travel that turns a press into a drag. Below it the press is a click. */
export const DRAG_THRESHOLD_PX = 3;

/** Click, keyboard or a value set from outside: glide over with a soft landing. */
export const GLIDE = { type: "spring", stiffness: 380, damping: 30 } as const;

/** Dragging over coarse steps: snappy hop to the next step. */
export const HOP = { type: "spring", stiffness: 700, damping: 32 } as const;

/** Thumb size in px, matches `size-4`. */
export const THUMB_PX = 16;

/** Space between a thumb and the track pieces on either side of it. */
export const GAP_PX = 4;

/** Squeeze and bounce of the dot. */
export const THUMB_DOT_SPRING = { type: "spring", stiffness: 600, damping: 14 } as const;

/** Squeezed while held, springs past its size on release so it lands with a little bounce. */
export function thumbDotScale(pressed: boolean, hovered: boolean) {
  if (pressed) return 0.82;
  if (hovered) return 1.1;
  return 1;
}

export const thumbFrame = tv({
  base: "block size-4 rounded-full outline-none cursor-grab active:cursor-grabbing",
  variants: {
    // Ring only for keyboard focus. A click focuses the thumb too, which the browser may report
    // as `:focus-visible` as well.
    focusRing: {
      true: "focus-visible:ring-2 focus-visible:ring-ring/40 focus-visible:ring-offset-2 focus-visible:ring-offset-background",
    },
  },
});

export const thumbDot = tv({
  base: [
    // Presses go to the thumb itself
    "pointer-events-none block size-full rounded-full",
    // Theme colors. In dark mode the shadow can't lift it off the page, a light border and ring outline it.
    "bg-background shadow-[0_1px_4px_rgba(0,0,0,0.25),0_2px_8px_rgba(0,0,0,0.10)]",
    "border border-border ring-2 ring-background/50",
    "dark:ring-foreground/20 dark:border-foreground/30",
  ],
});
