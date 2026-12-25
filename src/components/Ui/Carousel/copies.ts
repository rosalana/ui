import { injectCarouselRootContext } from "reka-ui";
import { watch, type Ref } from "vue";

/** Slides of a loop that is too short for reka-ui. */
export const SHORT_LOOP = 2;

/** On the slides rendered for the second time. */
export const COPY = "data-copy";

/**
 * A loop needs a hidden slide on both sides of the view, which two slides don't have: reka-ui
 * would only run back and forth between them. They are rendered twice then, so it has four and the
 * browser scrolls them like any other loop. `UiCarousel` and the indicators still count two.
 */
export function useLoopCopies(copies: Ref<boolean>) {
  const root = injectCarouselRootContext();

  function needed() {
    const { loop, fade, slidesToScroll } = root.options.value;
    const el = root.viewportElement.value;
    if (!loop || fade || slidesToScroll !== 1 || !el || !root.measured.value) return false;
    const slides = root.items.value.filter((item) => !item.hasAttribute(COPY));
    if (slides.length !== SHORT_LOOP) return false;
    // Smaller ones are seen both at once, a copy would be seen next to its original
    return slides.every((item) =>
      root.orientation.value === "vertical"
        ? item.offsetHeight >= el.clientHeight - 1
        : item.offsetWidth >= el.clientWidth - 1,
    );
  }

  watch(
    [root.items, root.options, root.orientation, root.measuredSnaps],
    () => (copies.value = needed()),
    { flush: "post" },
  );
}
