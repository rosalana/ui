import { onMounted, ref, toValue, watch, type MaybeRefOrGetter, type Ref } from "vue";
import { useMutationObserver } from "@vueuse/core";

/**
 * The color seen behind an element: the backgrounds of the element and the ones around it, painted
 * on top of each other, as `rgb(r g b)`. It's read after mount, whenever the element or the watch
 * source changes, and when the theme changes on `<html>` (its class, style or `data-theme`), once
 * more after the backgrounds that fade into the new theme are done.
 */
export function useColorBehind(el: MaybeRefOrGetter<HTMLElement | null | undefined>, watchSource?: Ref<unknown>) {
  const color = ref<string>();

  function process() {
    const element = toValue(el);
    if (element) color.value = colorBehind(element);
  }

  function processTheme() {
    process();

    const element = toValue(el);
    if (!element) return;

    // A surface that fades into its new color has it only at the end
    const fades = element.ownerDocument
      .getAnimations()
      .filter(
        (animation) =>
          animation instanceof CSSTransition &&
          animation.transitionProperty === "background-color" &&
          (animation.effect as KeyframeEffect).target?.contains(element),
      );
    if (fades.length) Promise.allSettled(fades.map((fade) => fade.finished)).then(process);
  }

  onMounted(process);
  watch(() => toValue(el), process);
  if (watchSource) watch(watchSource, process, { flush: "post" });

  useMutationObserver(() => toValue(el)?.ownerDocument.documentElement, () => requestAnimationFrame(processTheme), {
    attributes: true,
    attributeFilter: ["class", "style", "data-theme"],
  });

  return { color, process };
}

/** Paints the backgrounds from the page up to the element on one pixel and reads it. */
function colorBehind(el: HTMLElement) {
  const layers: string[] = [];
  for (let node: HTMLElement | null = el; node; node = node.parentElement) {
    const color = getComputedStyle(node).backgroundColor;
    if (color && color !== "transparent" && color !== "rgba(0, 0, 0, 0)") layers.push(color);
    // An opaque color hides everything under it
    if (/^rgb\(|^#|color\(srgb [\d.]+ [\d.]+ [\d.]+\)$/.test(color)) break;
  }
  if (!layers.length) return undefined;

  const context = Object.assign(document.createElement("canvas"), { width: 1, height: 1 }).getContext("2d");
  if (!context) return undefined;
  for (const color of [getComputedStyle(document.body).backgroundColor || "#fff", ...layers.reverse()]) {
    context.fillStyle = color;
    context.fillRect(0, 0, 1, 1);
  }
  const [r, g, b] = context.getImageData(0, 0, 1, 1).data;
  return `rgb(${r} ${g} ${b})`;
}
