import { animate } from "motion-v";
import { injectCarouselRootContext } from "reka-ui";
import { onBeforeUnmount, watch, type Ref } from "vue";
import { useResizeObserver } from "@vueuse/core";
import { GLIDE } from "./glide";

/** Length of the fade where the strip goes on out of view, in px. */
const FADE = 24;

/**
 * Keeps the current indicator in the middle of a strip that is longer than its place, so the next
 * ones are always at hand. Only the strip itself scrolls, never the page around it.
 *
 * `centerOf` gives the middle of an indicator from the start of the strip when it can't be
 * measured, because its size is just changing.
 */
export function useIndicatorStrip(
  strip: Ref<HTMLElement | null>,
  centerOf: (index: number) => number | undefined,
) {
  const root = injectCarouselRootContext();
  let glide: ReturnType<typeof animate> | undefined;

  const vertical = () => root.orientation.value === "vertical";

  function measure(el: HTMLElement) {
    const max = vertical() ? el.scrollHeight - el.clientHeight : el.scrollWidth - el.clientWidth;
    // Right to left the scroll goes from 0 down to -max
    const rtl = !vertical() && getComputedStyle(el).direction === "rtl";
    const position = Math.abs(vertical() ? el.scrollTop : el.scrollLeft);
    return { max, rtl, position };
  }

  /** Fades only the ends with something behind them. */
  function updateFade() {
    const el = strip.value;
    if (!el) return;
    const { max, rtl, position } = measure(el);
    const before = Math.min(Math.max(position, 0), FADE);
    const after = Math.min(Math.max(max - position, 0), FADE);
    el.style.setProperty("--fade-from", `${rtl ? after : before}px`);
    el.style.setProperty("--fade-to", `${rtl ? before : after}px`);
  }

  function stop() {
    glide?.stop();
    glide = undefined;
  }

  function center(instant = false) {
    const el = strip.value;
    const tabs = el?.querySelectorAll<HTMLElement>("[role=tab]");
    if (!el || !tabs?.length) return;
    // Fewer indicators than slides when these are rendered twice, see `useLoopCopies`
    const index = root.modelValue.value % tabs.length;
    const indicator = tabs[index];
    stop();

    const { max, rtl, position } = measure(el);
    // By the layout, not by the screen: a dialog that is just opening is scaled
    const measured = vertical()
      ? indicator.offsetTop + indicator.offsetHeight / 2
      : indicator.offsetLeft + indicator.offsetWidth / 2;
    const middle = centerOf(index) ?? (rtl ? el.clientWidth - measured : measured);
    const size = vertical() ? el.clientHeight : el.clientWidth;
    const target = Math.min(Math.max(middle - size / 2, 0), Math.max(max, 0));

    const scroll = (value: number) => {
      if (vertical()) el.scrollTop = value;
      else el.scrollLeft = rtl ? -value : value;
    };
    if (Math.abs(target - position) < 1) return;
    if (instant || root.reducedMotion.value) scroll(target);
    else glide = animate(position, target, { ...GLIDE, onUpdate: scroll });
  }

  watch(root.modelValue, () => center(), { flush: "post" });
  watch(
    [strip, root.snapCount, root.orientation],
    () => {
      center(true);
      updateFade();
    },
    { flush: "post" },
  );
  useResizeObserver(strip, () => {
    center(true);
    updateFade();
  });
  onBeforeUnmount(stop);

  return { updateFade, stop };
}
