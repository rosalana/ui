import { onMounted, type Ref } from "vue";
import { useResizeObserver } from "@vueuse/core";

/** Length of the fade at an edge the content goes on behind, in px. */
const FADE = 24;

/**
 * Tells the mask of the viewport how long each edge fades: not at all where the content ends,
 * and only as far as there is something left to scroll to.
 */
export function useScrollFade(viewport: Ref<HTMLElement | undefined>) {
  function updateFade() {
    const el = viewport.value;
    if (!el) return;

    const set = (edge: string, hidden: number) =>
      el.style.setProperty(`--fade-${edge}`, `${Math.min(Math.max(hidden, 0), FADE)}px`);

    set("top", el.scrollTop);
    set("bottom", el.scrollHeight - el.clientHeight - el.scrollTop);

    // Right to left the scroll goes from 0 down to -max
    const max = el.scrollWidth - el.clientWidth;
    const left = getComputedStyle(el).direction === "rtl" ? max + el.scrollLeft : el.scrollLeft;
    set("left", left);
    set("right", max - left);
  }

  onMounted(updateFade);
  // The content too, it can grow while the viewport stays the same
  useResizeObserver(
    () => [viewport.value, viewport.value?.firstElementChild as HTMLElement | undefined],
    updateFade,
  );

  return { updateFade };
}
