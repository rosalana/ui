import { animate, motionValue } from "motion-v";
import { injectCarouselRootContext } from "reka-ui";
import { onBeforeUnmount, watch, type Ref } from "vue";
import { useResizeObserver } from "@vueuse/core";
import { GLIDE } from "./glide";

/** The picture that is a slide on its own, not one inside a bigger slide. */
export function pictureOf(slide: HTMLElement | undefined): HTMLElement | undefined {
  return slide?.querySelector<HTMLElement>(":scope > [data-slot=image], :scope > img") ?? undefined;
}

/**
 * Keeps the overlay over the current picture, which can be smaller than the view. The arrows and
 * a caption are then always at its edges. Any other slide has the overlay over all of the view.
 */
export function useFittedOverlay(
  overlay: Ref<HTMLElement | null>,
  view: Ref<HTMLElement | null>,
  enabled: () => boolean,
) {
  const root = injectCarouselRootContext();
  // Empty space at both sides of the picture, and above and below it
  const x = motionValue(0);
  const y = motionValue(0);
  let running: ReturnType<typeof animate>[] = [];

  const unsubscribe = [
    x.on("change", (value) => overlay.value?.style.setProperty("inset-inline", `${value}px`)),
    y.on("change", (value) => overlay.value?.style.setProperty("inset-block", `${value}px`)),
  ];

  function current() {
    const item = root.snaps.value[root.modelValue.value]?.items[0] ?? root.modelValue.value;
    return enabled() ? pictureOf(root.items.value[item]) : undefined;
  }

  function stop() {
    running.forEach((animation) => animation.stop());
    running = [];
  }

  function place(smooth: boolean) {
    const box = view.value;
    if (!box || !overlay.value) return;
    const picture = current();
    // Several slides next to each other have no picture to hold on to
    const alone = picture && picture.parentElement!.offsetWidth >= box.offsetWidth - 1;
    const space = alone
      ? {
          x: Math.max(0, (box.offsetWidth - picture.offsetWidth) / 2),
          y: Math.max(0, (box.offsetHeight - picture.offsetHeight) / 2),
        }
      : { x: 0, y: 0 };
    // An arrow under the mouse stays there, so it can be clicked again and again
    if (smooth && held()) space.x = x.get();

    stop();
    if (!smooth || root.reducedMotion.value) {
      x.jump(space.x);
      y.jump(space.y);
    } else {
      running = [animate(x, space.x, GLIDE), animate(y, space.y, GLIDE)];
    }
  }

  function held() {
    return !!overlay.value?.matches(":hover") && window.matchMedia("(hover: hover)").matches;
  }

  watch(root.modelValue, () => place(true), { flush: "post" });
  watch(overlay, () => place(false), { flush: "post" });
  // A picture gets its shape once it loads. On the way to it the overlay only changes its course.
  useResizeObserver([view, () => current()], () =>
    place(running.some((animation) => animation.state === "running") || held()),
  );
  onBeforeUnmount(() => {
    stop();
    unsubscribe.forEach((off) => off());
  });

  return { release: () => place(true) };
}
