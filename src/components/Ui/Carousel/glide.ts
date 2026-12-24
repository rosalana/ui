import { animate, motionValue } from "motion-v";
import { injectCarouselRootContext } from "reka-ui";
import { nextTick, onBeforeUnmount, watch } from "vue";
import type { CarouselGestures } from "./context";

/** Slides glide over with a soft landing, without swinging past the snap. */
export const GLIDE = { type: "spring", stiffness: 260, damping: 32 } as const;

/** On the viewport while the browser's own snapping has to stay off, see `CarouselContent`. */
const GLIDING = "data-gliding";

/** Drag positions older than this don't count into the speed of the throw, in ms. */
const THROW_WINDOW = 80;

/** Speed of a throw per px left to go, in 1/s. A hard throw just before a snap won't fly past it. */
const MAX_THROW = 20;

/** Speed in px/s and length in px that make a drag a throw to the next slide. */
const THROW_SPEED = 300;
const THROW_DISTANCE = 10;

/** Travel of a trackpad that moves faded slides by one, and the pause that ends its gesture in ms. */
const WHEEL_DISTANCE = 30;
const WHEEL_PAUSE = 180;

/** Quiet time after which a slide the user stopped halfway is settled, in ms. */
const SETTLE_DELAY = 150;

/**
 * reka-ui measures the slides on the screen. Inside something scaled, like a dialog that is just
 * opening, they would come out smaller than they scroll and the carousel would rest beside the
 * slide. While that lasts, the slides report their place without the scale.
 */
function useUnscaledSlides() {
  const root = injectCarouselRootContext();
  const patched = new Set<HTMLElement>();
  const measure = (el: Element) => Element.prototype.getBoundingClientRect.call(el);

  function patch(el: HTMLElement) {
    if (patched.has(el)) return;
    patched.add(el);
    el.getBoundingClientRect = () => {
      const box = measure(el);
      const viewport = root.viewportElement.value;
      if (!viewport) return box;
      const view = measure(viewport);
      // offsetWidth is rounded, a pixel of difference is no scale
      if (!view.width || !view.height || Math.abs(view.width - viewport.offsetWidth) < 1) return box;
      const x = viewport.offsetWidth / view.width;
      const y = viewport.offsetHeight / view.height;
      return new DOMRect(
        view.left + (box.left - view.left) * x,
        view.top + (box.top - view.top) * y,
        box.width * x,
        box.height * y,
      );
    };
  }

  function unpatch(el: HTMLElement) {
    Reflect.deleteProperty(el, "getBoundingClientRect");
    patched.delete(el);
  }

  // Sync, so it's there before the first measuring
  watch(
    [root.viewportElement, root.items],
    ([viewport, items]) => {
      const current = new Set(viewport ? [viewport, ...items] : items);
      patched.forEach((el) => !current.has(el) && unpatch(el));
      current.forEach(patch);
    },
    { immediate: true, flush: "sync" },
  );
  onBeforeUnmount(() => patched.forEach(unpatch));
}

/**
 * Moves the slides with a motion-v spring.
 *
 * reka-ui owns the carousel (snaps, dragging, looping, keyboard) and moves it by scrolling the
 * viewport with `behavior: "smooth"`. That call is replaced here, and dragging a loop gets to go
 * around. Everything else keeps going through the native scroll. reka-ui must see the glide as one scroll: one `scrollend` at
 * the end, and no CSS snapping on the way, which would pull every frame back to a snap.
 */
export function useCarouselGlide(gestures: CarouselGestures) {
  const root = injectCarouselRootContext();
  const position = motionValue(0);
  useUnscaledSlides();

  let dispose: (() => void) | undefined;

  function install(el: HTMLElement) {
    const native = el.scrollTo.bind(el);
    const vertical = () => root.orientation.value === "vertical";
    const current = () => (vertical() ? el.scrollTop : el.scrollLeft);

    let glide: ReturnType<typeof animate> | undefined;
    let settling: ReturnType<typeof setTimeout> | undefined;
    let touching = false;
    // Speed of an interrupted glide. A next step right after it carries on instead of stopping.
    let carried = { velocity: 0, time: 0 };
    let drag: { position: number; time: number }[] = [];
    // How far the slides of a loop have moved under the pointer by changing places in this drag
    let turned = 0;
    // Where the running glide is heading
    let destination = 0;
    // A mouse button held on the slides, and what was going on when it went down
    let press: { from: number; ahead: number; index: number; gliding: boolean } | undefined;
    // The drag that has just ended: its speed and how far it got the slides to change places
    let release: { velocity: number; turned: number } | undefined;
    let removePress: (() => void) | undefined;

    /**
     * reka-ui puts the slides of a loop in a new order only once they rest, so a long drag would
     * run into the end of the row. Here they change places on the way: the slide at the end goes
     * to the middle and the scroll moves along with it, so nothing on screen does.
     */
    function turn(target: number) {
      const items = root.items.value;
      const rtl = !vertical() && root.dir.value === "rtl";
      const max = vertical() ? el.scrollHeight - el.clientHeight : el.scrollWidth - el.clientWidth;
      const [low, high] = rtl ? [-max, 0] : [0, max];
      const startOf = (item: HTMLElement) => {
        const box = item.getBoundingClientRect();
        return vertical() ? box.top : rtl ? box.right : box.left;
      };

      let position = target + turned;
      // More than once when a single move of the pointer passes several slides
      for (let i = 0; i < items.length && (position <= low || position >= high); i++) {
        native({ [vertical() ? "top" : "left"]: position, behavior: "instant" });
        const view = startOf(el);
        const distances = items.map((item) => Math.abs(startOf(item) - view));
        const nearest = distances.indexOf(Math.min(...distances));
        const group = root.snaps.value.find((snap) => snap.items.includes(nearest))?.items ?? [nearest];
        const anchor = items[group[0]];

        // The same order reka-ui makes at rest, so it has nothing left to do then
        const middle = Math.floor((items.length - group.length) / 2);
        const order = items.map((_, k) => (k - group[0] + middle + items.length) % items.length);
        const before = startOf(anchor);
        items.forEach((item, k) => (item.style.order = String(order[k])));
        const moved = startOf(anchor) - before;
        if (Math.abs(moved) < 1) break;

        root.loopOrder.value = order;
        // Makes reka-ui measure the new places
        root.items.value = [...items];
        turned += moved;
        position += moved;
      }
      return position;
    }

    function stop() {
      if (!glide) return;
      carried = { velocity: position.getVelocity(), time: performance.now() };
      glide.stop();
      glide = undefined;
    }

    /** Speed of the drag over its last moments, in px/s. */
    function dragVelocity() {
      const now = performance.now();
      const recent = drag.filter((sample) => now - sample.time <= THROW_WINDOW);
      const first = recent[0];
      const last = recent[recent.length - 1];
      return first && last && last.time > first.time
        ? ((last.position - first.position) / (last.time - first.time)) * 1000
        : 0;
    }

    function startVelocity(distance: number) {
      const thrown = dragVelocity();
      drag = [];
      if (thrown) {
        const max = Math.abs(distance) * MAX_THROW;
        return Math.min(Math.max(thrown, -max), max);
      }
      return performance.now() - carried.time <= THROW_WINDOW ? carried.velocity : 0;
    }

    function glideTo(target: number) {
      stop();
      clearTimeout(settling);
      settling = undefined;
      el.setAttribute(GLIDING, "");
      destination = target;
      const from = current();
      const velocity = startVelocity(target - from);
      position.jump(from);
      glide = animate(position, target, {
        ...GLIDE,
        velocity,
        onUpdate: (value: number) =>
          native({ [vertical() ? "top" : "left"]: value, behavior: "instant" }),
        onComplete: () => {
          glide = undefined;
          el.dispatchEvent(new Event("scrollend"));
        },
      });
    }

    function scrollTo(options?: ScrollToOptions | number, y?: number) {
      if (typeof options === "number") {
        stop();
        native(options, y ?? 0);
        return;
      }
      const target = vertical() ? options?.top : options?.left;
      if (options?.behavior === "smooth" && target !== undefined) {
        glideTo(target);
        return;
      }
      // auto-scroll waits until the slides land after a drag. Cut short, reka-ui would wait for the
      // end of that scroll forever and never put the slides of the loop in a new order again.
      if (glide && !root.dragging.value && root.autoScroll.value && root.playing.value) return;
      // An instant scroll takes over: a drag, or the slides of a loop changing places
      stop();
      if (root.dragging.value && target !== undefined) {
        drag.push({ position: target, time: performance.now() });
        if (drag.length > 20) drag.shift();
        if (root.loopActive.value) {
          native({ [vertical() ? "top" : "left"]: turn(target), behavior: "instant" });
          return;
        }
      }
      native(options);
    }

    /** The user took the slides over mid-glide. They finish on their own, or are settled later. */
    function yieldToUser() {
      if (!glide) return;
      stop();
      carried.time = 0;
      settleSoon();
    }

    function settleSoon() {
      clearTimeout(settling);
      settling = setTimeout(() => {
        settling = undefined;
        if (!touching && !glide) el.dispatchEvent(new Event("scrollend"));
      }, SETTLE_DELAY);
    }

    // Every frame of the glide is a finished scroll for the browser. And auto-scroll waiting for
    // the mouse to leave stays where it is, reka-ui would take it back to the nearest slide.
    function onScrollendCapture(event: Event) {
      const waiting = !!root.autoScroll.value && root.playing.value && !root.dragging.value;
      if (glide || press || (event.isTrusted && waiting)) event.stopImmediatePropagation();
    }

    // After reka-ui's own listener, which may have started another glide
    function onScrollend() {
      if (!glide && !touching && !settling && !root.dragging.value) el.removeAttribute(GLIDING);
    }

    function onScroll() {
      if (settling) settleSoon();
    }

    function onTouchstart() {
      touching = true;
      yieldToUser();
    }

    function onTouchend(event: TouchEvent) {
      touching = event.touches.length > 0;
      if (!touching && !glide && el.hasAttribute(GLIDING)) settleSoon();
    }

    /**
     * Pressing the slides stops them under the pointer, so a drag starts from where they are.
     * Let go without a drag they go on.
     */
    function onPointerdown(event: PointerEvent) {
      const { draggable, fade } = root.options.value;
      if (event.pointerType === "touch" || !event.isPrimary || event.button !== 0) return;
      if (!draggable || fade) return;
      removePress?.();
      const from = current();
      const gliding = !!glide;
      press = { from, ahead: gliding ? destination - from : 0, index: root.modelValue.value, gliding };
      release = undefined;
      stop();

      const up = () => {
        const held = press;
        removePress?.();
        if (!held) return;
        if (release) throwOn(held, release);
        else if (held.gliding && !root.dragging.value) glideTo(held.from + held.ahead);
        release = undefined;
      };
      // After the listeners reka-ui has just added to the document, which end the drag
      const { ownerDocument: doc } = el;
      const win = doc.defaultView;
      doc.addEventListener("pointerup", up);
      doc.addEventListener("pointercancel", up);
      win?.addEventListener("blur", up);
      removePress = () => {
        press = undefined;
        removePress = undefined;
        doc.removeEventListener("pointerup", up);
        doc.removeEventListener("pointercancel", up);
        win?.removeEventListener("blur", up);
      };
    }

    /**
     * reka-ui lands a throw on the slide nearest to it. For slides caught on their way that is
     * often just the one they were heading to, and the throw would seem to do nothing. It always
     * goes at least one further than that.
     */
    function throwOn(held: NonNullable<typeof press>, { velocity, turned }: NonNullable<typeof release>) {
      if (root.options.value.dragFree || root.autoScroll.value) return;
      const direction = Math.sign(velocity);
      const landing = glide ? destination : current();
      const travelled = landing - turned - held.from;
      if (Math.abs(velocity) < THROW_SPEED || direction * travelled > direction * held.ahead + 1) return;

      const count = root.snapCount.value;
      const rtl = !vertical() && root.dir.value === "rtl";
      const next = held.index + (rtl ? -direction : direction);
      if (root.loopActive.value) root.changeModelValue((next + count) % count);
      else if (next >= 0 && next < count) root.changeModelValue(next);
    }

    let wheeled = 0;
    let wheelPaged = false;
    let wheelEnd: ReturnType<typeof setTimeout> | undefined;

    /** Faded slides don't scroll, so a trackpad moves them here, the same as a drag does. */
    function pageByWheel(event: WheelEvent) {
      event.preventDefault();
      clearTimeout(wheelEnd);
      wheelEnd = setTimeout(() => {
        wheeled = 0;
        wheelPaged = false;
      }, WHEEL_PAUSE);
      if (wheelPaged) return;
      wheeled += root.dir.value === "rtl" ? -event.deltaX : event.deltaX;
      if (Math.abs(wheeled) < WHEEL_DISTANCE) return;
      wheelPaged = true;
      root.reportInteraction();
      if (wheeled > 0) root.scrollNext();
      else root.scrollPrev();
    }

    /** Something in the slide, like a wide table, that the wheel scrolls instead. */
    function scrollsInside(event: WheelEvent) {
      for (
        let node = event.target as HTMLElement | null;
        node && node !== el;
        node = node.parentElement
      ) {
        const style = getComputedStyle(node);
        const [overflow, room, at, delta] = vertical()
          ? [style.overflowY, node.scrollHeight - node.clientHeight, node.scrollTop, event.deltaY]
          : [style.overflowX, node.scrollWidth - node.clientWidth, Math.abs(node.scrollLeft), event.deltaX];
        if (!/auto|scroll/.test(overflow) || room < 1) continue;
        if (style.direction === "rtl" && !vertical()) return true;
        if (delta > 0 ? at < room - 1 : at > 0) return true;
      }
      return false;
    }

    function onWheel(event: WheelEvent) {
      const along = vertical()
        ? Math.abs(event.deltaY) > Math.abs(event.deltaX)
        : Math.abs(event.deltaX) > Math.abs(event.deltaY);
      // Prevented: reka-ui pages through the slides itself, with the wheel option
      if (!along || event.defaultPrevented || event.ctrlKey) return;
      const { fade, wheel } = root.options.value;
      if (fade) {
        // The vertical wheel over faded slides belongs to the page
        const sideways = Math.abs(event.deltaX) > Math.abs(event.deltaY);
        if (gestures.scrollable.value && !wheel && sideways && !scrollsInside(event)) {
          pageByWheel(event);
        }
      } else if (gestures.scrollable.value) {
        root.reportInteraction();
        yieldToUser();
      } else if (!scrollsInside(event)) {
        event.preventDefault();
      }
    }

    // Sync: at the end of a drag this runs before reka-ui picks the slide to land on
    const stopWatching = watch(
      root.dragging,
      (dragging) => {
        const last = drag[drag.length - 1];
        const moved = press && last ? Math.abs(last.position - press.from) : 0;
        if (dragging) drag = [];
        else release = { velocity: moved >= THROW_DISTANCE ? dragVelocity() : 0, turned };
        turned = 0;
      },
      { flush: "sync" },
    );

    const passive = { passive: true };
    el.scrollTo = scrollTo as typeof el.scrollTo;
    el.addEventListener("scrollend", onScrollendCapture, true);
    el.addEventListener("scrollend", onScrollend);
    el.addEventListener("scroll", onScroll, passive);
    el.addEventListener("touchstart", onTouchstart, passive);
    el.addEventListener("touchend", onTouchend, passive);
    el.addEventListener("touchcancel", onTouchend, passive);
    el.addEventListener("wheel", onWheel, { passive: false });
    el.addEventListener("pointerdown", onPointerdown);

    return () => {
      stop();
      stopWatching();
      removePress?.();
      clearTimeout(wheelEnd);
      clearTimeout(settling);
      Reflect.deleteProperty(el, "scrollTo");
      el.removeAttribute(GLIDING);
      el.removeEventListener("scrollend", onScrollendCapture, true);
      el.removeEventListener("scrollend", onScrollend);
      el.removeEventListener("scroll", onScroll);
      el.removeEventListener("touchstart", onTouchstart);
      el.removeEventListener("touchend", onTouchend);
      el.removeEventListener("touchcancel", onTouchend);
      el.removeEventListener("wheel", onWheel);
      el.removeEventListener("pointerdown", onPointerdown);
    };
  }

  watch(
    root.viewportElement,
    (el) => {
      dispose?.();
      dispose = el ? install(el) : undefined;
    },
    { immediate: true, flush: "post" },
  );

  // auto-height: reka-ui sets the height of the new slide at once, the spring gets it there
  watch(root.modelValue, async () => {
    const el = root.viewportElement.value;
    const { autoHeight } = root.options.value;
    if (!el || !autoHeight || root.orientation.value === "vertical" || root.reducedMotion.value) return;
    const from = parseFloat(getComputedStyle(el).height);
    await nextTick();
    const to = parseFloat(el.style.height);
    if (Number.isFinite(to) && Math.abs(to - from) >= 1) {
      animate(el, { height: [`${from}px`, `${to}px`] }, GLIDE);
    }
  });

  onBeforeUnmount(() => dispose?.());
}
