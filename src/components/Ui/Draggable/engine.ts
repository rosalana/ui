import { animate, motionValue, type MotionValue } from "motion-v";
import { nextTick, shallowRef, toRaw, type InjectionKey, type Ref } from "vue";
import type { DraggableChange } from "./types";

/**
 * Drag engine shared by every UiDraggable on the page.
 *
 * The dragged item stays in its list as a placeholder and a copy of its element (the overlay)
 * follows the pointer. Lists are reordered through their v-model while dragging, so Vue stays the
 * only one who touches the DOM. motion-v springs move the neighbours from where they were.
 */

export type DraggableList = {
  el: () => HTMLElement | undefined;
  values: () => unknown[];
  update: (values: unknown[]) => void;
  group: () => string | undefined;
  disabled: () => boolean;
  sort: () => boolean;
  pull: () => boolean | "clone";
  accepts: (value: unknown) => boolean;
  clone: (value: unknown) => unknown;
  onStart: (value: unknown) => void;
  onEnd: (value: unknown) => void;
  onChange: (change: DraggableChange) => void;
  announce: (event: "lifted" | "moved" | "dropped" | "canceled", position: number, total: number) => string;
};

export type DraggableItem = {
  list: DraggableList;
  /** The item this one is nested in. */
  parent?: DraggableItem;
  el: () => HTMLElement | undefined;
  value: () => unknown;
  disabled: () => boolean;
  handles: Ref<HTMLElement[]>;
  x: MotionValue<number>;
  y: MotionValue<number>;
};

type Point = { x: number; y: number };

type Drag = {
  mode: "pointer" | "keyboard";
  /** The value being dragged, the copy once a list with pull="clone" gave one out. */
  value: unknown;
  original: unknown;
  copy?: unknown;
  source: DraggableList;
  from: number;
  /** The list the value is in now. */
  list: DraggableList;
  /** Values of the changed lists before the drag. */
  before: Map<DraggableList, unknown[]>;
};

type Overlay = {
  box: HTMLElement;
  copy: HTMLElement;
  x: MotionValue<number>;
  y: MotionValue<number>;
  /** 0 lies in the list, 1 is held above it. */
  lift: MotionValue<number>;
  rect: DOMRect;
};

export const draggableListKey: InjectionKey<DraggableList> = Symbol("UiDraggable");
export const draggableItemKey: InjectionKey<DraggableItem | undefined> = Symbol("UiDraggableItem");
/** The item around a nested list. */
export const draggableParentKey: InjectionKey<DraggableItem | undefined> = Symbol("UiDraggableParent");

/** Damped enough to arrive without swinging past, neighbours change direction often. */
const SPRING = { type: "spring", stiffness: 500, damping: 44 } as const;
const LIFT = { ...SPRING, restDelta: 0.005, restSpeed: 0.05 } as const;
/** Mouse travel that turns a press into a drag, so clicks keep working. */
const THRESHOLD = 5;
/** Touch without a handle drags after a hold, a swipe still scrolls the page. */
const HOLD = 220;
const SCROLL_EDGE = 48;
/** Pixels per millisecond at the very edge. */
const SCROLL_SPEED = 1;
/** Controls that use the pointer themselves. */
const CONTROLS = "input, textarea, select, [contenteditable]:not([contenteditable=false]), [role=slider]";

const lists = new Set<DraggableList>();
const items = new Set<DraggableItem>();

const drag = shallowRef<Drag>();
let overlay: Overlay | undefined;
let pointer: Point = { x: 0, y: 0 };
/** A reorder that waits for Vue to render. */
let pending: Promise<void> | undefined;
/** The pointer moved while a reorder was waiting. */
let missed = false;
let ending = false;
let stopListening: (() => void) | undefined;
let finishDrop: (() => void) | undefined;
let handledPress: Event | undefined;

const same = (a: unknown, b: unknown) => toRaw(a) === toRaw(b);
const indexIn = (list: DraggableList, value: unknown) =>
  list.values().findIndex((item) => same(item, value));

export function registerList(list: DraggableList) {
  lists.add(list);
  return () => {
    lists.delete(list);
    // The page went away in the middle of a drag
    if (drag.value && (drag.value.list === list || drag.value.source === list)) abort();
  };
}

export function registerItem(item: DraggableItem) {
  items.add(item);
  return () => {
    items.delete(item);
    item.x.stop();
    item.y.stop();
  };
}

/** Motion values of an item, written to `translate` so a `transform` of the app is kept. */
export function createOffset(el: () => HTMLElement | undefined) {
  const x = motionValue(0);
  const y = motionValue(0);
  const write = () => {
    const node = el();
    if (!node) return;
    const moving = !!(x.get() || y.get());
    node.style.translate = moving ? `${x.get()}px ${y.get()}px` : "";
    // A CSS transition would trail behind the spring
    node.style.transition = moving ? "none" : "";
  };
  x.on("change", write);
  y.on("change", write);
  return { x, y };
}

export function itemState(list: DraggableList, value: unknown) {
  const current = drag.value;
  if (!current || current.list !== list || !same(current.value, value)) return undefined;
  return current.mode === "pointer" ? "placeholder" : "lifted";
}

export const isOver = (list: DraggableList) => drag.value?.list === list;

/**
 * Puts a value somewhere at once and lets it travel to its target. `set()` would count the jump
 * as speed and the spring would throw the item away, the faster the drag the further.
 */
function travel(value: MotionValue<number>, from: number, to = 0) {
  const velocity = value.getVelocity();
  value.jump(from);
  if (from !== to) animate(value, to, { ...SPRING, velocity });
}

const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Geometry

/** Where the item sits in the layout, without the springs still running on it. */
function layoutRect(item: DraggableItem) {
  const rect = item.el()!.getBoundingClientRect();
  let { x, y } = rect;
  for (let at: DraggableItem | undefined = item; at; at = at.parent) {
    x -= at.x.get();
    y -= at.y.get();
  }
  return new DOMRect(x, y, rect.width, rect.height);
}

const center = (rect: DOMRect): Point => ({
  x: rect.x + rect.width / 2,
  y: rect.y + rect.height / 2,
});

function distance(point: Point, rect: DOMRect) {
  return Math.hypot(
    Math.max(rect.left - point.x, 0, point.x - rect.right),
    Math.max(rect.top - point.y, 0, point.y - rect.bottom),
  );
}

const contains = (rect: DOMRect, point: Point) => distance(point, rect) === 0;

const shareRow = (a: DOMRect, b: DOMRect) =>
  Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > Math.min(a.height, b.height) / 2;

function nearest<T extends { rect: DOMRect }>(entries: T[], point: Point) {
  return entries.reduce<T | undefined>(
    (best, entry) =>
      !best || distance(point, entry.rect) < distance(point, best.rect) ? entry : best,
    undefined,
  );
}

/** Items of a list in the order of its values, with their places in the layout. */
function entriesOf(list: DraggableList) {
  return [...items]
    .filter((item) => item.list === list && item.el()?.isConnected)
    .map((item) => ({ item, index: indexIn(list, item.value()), rect: layoutRect(item) }))
    .filter((entry) => entry.index !== -1)
    .sort((a, b) => a.index - b.index);
}

function activeItem() {
  const current = drag.value;
  if (!current) return undefined;
  return [...items].find(
    (item) => item.list === current.list && same(item.value(), current.value) && item.el(),
  );
}

// Reordering

function canEnter(list: DraggableList) {
  const { source, original } = drag.value!;
  if (list === source) return true;
  const group = list.group();
  if (!group || group !== source.group() || source.pull() === false) return false;
  return !list.disabled() && list.accepts(original);
}

/** Runs a change of the lists and lets the items travel from their old places to the new ones. */
function commit(change: () => void) {
  const relative = (item: DraggableItem) => {
    const rect = layoutRect(item);
    const base = item.parent?.el() ? layoutRect(item.parent) : undefined;
    return { x: rect.x - (base?.x ?? 0), y: rect.y - (base?.y ?? 0) };
  };
  const connected = () => [...items].filter((item) => item.el()?.isConnected);
  const before = new Map(connected().map((item) => [item, relative(item)]));

  change();

  const run = nextTick().then(() => {
    // Read every place first, moving one item would shift the ones nested in it
    const after = connected().map((item) => ({ item, from: before.get(item), to: relative(item) }));
    const instant = reducedMotion();
    // The placeholder is a gap, it opens where the item will land and doesn't fly over the others
    const gap = drag.value?.mode === "pointer" ? activeItem() : undefined;
    for (const { item, from, to } of after) {
      if (!from || (from.x === to.x && from.y === to.y)) continue;
      const still = instant || item === gap;
      travel(item.x, still ? 0 : from.x - to.x + item.x.get());
      travel(item.y, still ? 0 : from.y - to.y + item.y.get());
    }
    if (pending === run) pending = undefined;
    if (missed) {
      missed = false;
      track();
    }
  });
  pending = run;
  return run;
}

function write(list: DraggableList, values: unknown[]) {
  const { before } = drag.value!;
  if (!before.has(list)) before.set(list, [...list.values()]);
  list.update(values);
}

/** Puts the dragged value into a list, at an index counted without the value itself. */
function moveTo(list: DraggableList, index: number) {
  const current = drag.value!;
  return commit(() => {
    const without = (from: DraggableList) =>
      from.values().filter((value) => !same(value, current.value));

    if (list === current.list) {
      const values = without(list);
      values.splice(index, 0, current.value);
      write(list, values);
      return;
    }

    const cloning = current.source.pull() === "clone";
    const leavesOriginal = cloning && current.list === current.source;
    const returns = list === current.source;

    if (!leavesOriginal) write(current.list, without(current.list));

    if (cloning && returns) {
      // The original never left, only the copy goes away
      drag.value = { ...current, list, value: current.original };
      return;
    }

    const copy = cloning ? (current.copy ?? current.source.clone(current.original)) : undefined;
    const value = cloning ? copy : current.value;
    const values = [...list.values()];
    values.splice(returns && !list.sort() ? current.from : index, 0, value);
    drag.value = { ...current, list, value, copy };
    write(list, values);
  });
}

/** The index for a value coming to a list at the given point. */
function entryIndex(list: DraggableList, point: Point) {
  const entries = entriesOf(list);
  const over = nearest(entries, point);
  if (!over) return 0;

  const style = getComputedStyle(list.el()!);
  const horizontal =
    entries.length > 1
      ? shareRow(entries[0].rect, entries[1].rect)
      : style.display.includes("flex") && style.flexDirection.startsWith("row");
  const middle = center(over.rect);
  const after = horizontal
    ? style.direction === "rtl"
      ? point.x < middle.x
      : point.x > middle.x
    : point.y > middle.y;
  return over.index + (after ? 1 : 0);
}

/** Finds the place under the pointer and moves the dragged value there. */
function track() {
  const current = drag.value;
  if (!current || current.mode !== "pointer" || ending) return;
  if (pending) {
    missed = true;
    return;
  }

  const active = activeItem();
  const under = [...lists]
    .map((list) => ({ list, el: list.el() }))
    .filter(
      ({ list, el }) =>
        el?.isConnected &&
        !active?.el()?.contains(el) &&
        contains(el.getBoundingClientRect(), pointer) &&
        canEnter(list),
    );
  // Of nested lists the innermost one
  const target =
    under.find(({ el }) => !under.some((other) => other.el !== el && el!.contains(other.el!)))
      ?.list ?? current.list;

  if (target !== current.list) {
    void moveTo(target, entryIndex(target, pointer)).then(track);
    return;
  }

  if (!active || (target === current.source && !target.sort())) return;

  const entries = entriesOf(target);
  const own = entries.find((entry) => entry.item === active);
  const over = nearest(entries, pointer);
  if (!own || !over || over === own || distance(pointer, own.rect) <= distance(pointer, over.rect))
    return;

  // Wait until the pointer is where the item will land, else items of other sizes flicker
  const [a, b] = [own.rect, over.rect];
  const lands = shareRow(a, b)
    ? b.left > a.left
      ? pointer.x > b.right - a.width
      : pointer.x < b.left + a.width
    : b.top > a.top
      ? pointer.y > b.bottom - a.height
      : pointer.y < b.top + a.height;
  if (lands) void moveTo(target, over.index);
}

// Overlay

const INHERITED = [
  "color",
  "font",
  "letterSpacing",
  "textAlign",
  "textTransform",
  "whiteSpace",
  "direction",
  "listStyle",
] as const;

function createOverlay(el: HTMLElement, rect: DOMRect): Overlay {
  const copy = el.cloneNode(true) as HTMLElement;
  for (const node of [copy, ...Array.from(copy.querySelectorAll("[id]"))]) node.removeAttribute("id");
  // cloneNode leaves out what the user typed
  const fields = "input, textarea, select";
  const typed = el.querySelectorAll<HTMLInputElement>(fields);
  copy.querySelectorAll<HTMLInputElement>(fields).forEach((field, i) => {
    if (field.type === "file") return;
    // Two radios of one name would uncheck the real one
    field.removeAttribute("name");
    field.value = typed[i].value;
    field.checked = typed[i].checked;
  });

  // The list must not show through an item without a background
  if (getComputedStyle(el).backgroundColor === "rgba(0, 0, 0, 0)") copy.classList.add("bg-background");
  Object.assign(copy.style, {
    translate: "",
    transition: "none",
    margin: "0",
    boxSizing: "border-box",
    width: `${rect.width}px`,
    height: `${rect.height}px`,
  });

  const box = document.createElement("div");
  box.dataset.slot = "draggable-overlay";
  box.className = "pointer-events-none fixed z-[9999]";
  box.inert = true;
  box.setAttribute("aria-hidden", "true");

  const inherited = getComputedStyle(el.parentElement ?? el);
  for (const key of INHERITED) box.style[key] = inherited[key];
  Object.assign(box.style, {
    left: `${rect.x}px`,
    top: `${rect.y}px`,
    width: `${rect.width}px`,
    height: `${rect.height}px`,
    transformOrigin: `${pointer.x - rect.x}px ${pointer.y - rect.y}px`,
  });

  const table = el.closest("table");
  if (el instanceof HTMLTableRowElement && table && el.parentElement) {
    // A row only lays out inside a table, and alone it would lose the width of its columns
    Array.from(copy.children).forEach((cell, i) => {
      Object.assign((cell as HTMLElement).style, {
        boxSizing: "border-box",
        width: `${el.children[i].getBoundingClientRect().width}px`,
      });
    });
    const shell = table.cloneNode(false) as HTMLElement;
    const body = el.parentElement.cloneNode(false) as HTMLElement;
    for (const node of [shell, body]) node.removeAttribute("id");
    shell.style.tableLayout = "fixed";
    shell.style.width = `${rect.width}px`;
    body.append(copy);
    shell.append(body);
    box.append(shell);
    // A row has no edges of its own, on a dark page the shadow alone doesn't show
    box.classList.add("overflow-hidden", "rounded-lg", "bg-background", "ring-1", "ring-border");
  } else {
    box.append(copy);
  }

  const x = motionValue(0);
  const y = motionValue(0);
  const place = () => (box.style.translate = `${x.get()}px ${y.get()}px`);
  x.on("change", place);
  y.on("change", place);

  const instant = reducedMotion();
  const lift = motionValue(0);
  lift.on("change", (at) => {
    if (!instant) box.style.scale = `${1 + 0.03 * at}`;
    // A filter follows the shape of the copy, also when the app rotates it
    box.style.filter = `drop-shadow(0 ${6 * at}px ${12 * at}px rgb(0 0 0 / ${0.14 * at}))`;
  });

  document.body.append(box);
  // What the app styles through data-drag eases in from the look in the list, and back on the drop
  void copy.offsetWidth;
  if (!instant) copy.style.transition = "all 200ms ease-out";
  copy.dataset.drag = "overlay";
  if (instant) lift.set(1);
  else animate(lift, 1, LIFT);
  return { box, copy, x, y, lift, rect };
}

// Scrolling

/** Scrolls what is under the pointer when it comes near an edge. */
function autoScroll(elapsed: number) {
  const page = document.scrollingElement as HTMLElement | null;
  const force = (at: number, start: number, end: number) => {
    // A small scroller keeps a calm middle
    const edge = Math.min(SCROLL_EDGE, (end - start) / 4);
    const ratio =
      at < start + edge ? -(start + edge - at) / edge : at > end - edge ? (at - end + edge) / edge : 0;
    return Math.max(-1, Math.min(1, ratio)) * SCROLL_SPEED * elapsed;
  };

  let el = document.elementFromPoint(pointer.x, pointer.y) as HTMLElement | null;
  for (; el; el = el.parentElement) {
    const isPage = el === page;
    const style = getComputedStyle(el);
    const scrolls = (overflow: string) => isPage || overflow === "auto" || overflow === "scroll";
    const rect = isPage
      ? new DOMRect(0, 0, window.innerWidth, window.innerHeight)
      : el.getBoundingClientRect();
    const { scrollLeft, scrollTop } = el;
    if (scrolls(style.overflowX) && el.scrollWidth > el.clientWidth)
      el.scrollLeft += force(pointer.x, rect.left, rect.right);
    if (scrolls(style.overflowY) && el.scrollHeight > el.clientHeight)
      el.scrollTop += force(pointer.y, rect.top, rect.bottom);
    if (el.scrollLeft !== scrollLeft || el.scrollTop !== scrollTop) {
      track();
      return;
    }
  }
}

// Start and end

function begin(item: DraggableItem, mode: Drag["mode"]) {
  const { list } = item;
  const from = indexIn(list, item.value());
  if (from === -1) return false;
  const value = list.values()[from];
  ending = false;
  drag.value = { mode, value, original: value, source: list, from, list, before: new Map() };
  list.onStart(value);
  return true;
}

function abort() {
  stopListening?.();
  stopListening = undefined;
  finishDrop?.();
  overlay?.box.remove();
  overlay = undefined;
  reset();
}

function reset() {
  drag.value = undefined;
  ending = false;
  missed = false;
}

async function finish(canceled = false) {
  if (!drag.value || ending) return;
  ending = true;
  stopListening?.();
  stopListening = undefined;
  await pending;
  // The lists may have unmounted meanwhile
  if (!drag.value) return;

  if (canceled) {
    const { before, source, original } = drag.value;
    await commit(() => {
      for (const [list, values] of before) list.update(values);
      drag.value = { ...drag.value!, list: source, value: original };
    });
    if (!drag.value) return;
  }

  const { source, list, from, original, value, mode } = drag.value;
  const to = indexIn(list, value);
  const total = list.values().length;

  const held = overlay;
  const item = activeItem();
  const landing = held && item && dropOverlay(held, item);
  if (mode === "keyboard") say(list, canceled ? "canceled" : "dropped", to + 1, total);

  // The app hears about the drop right away, the landing only finishes the picture
  if (!canceled && to !== -1) {
    const placed = list.values()[to] ?? value;
    if (list === source) {
      if (from !== to) list.onChange({ type: "moved", value: placed, from, to });
    } else {
      if (source.pull() !== "clone") source.onChange({ type: "removed", value: original, from });
      list.onChange({ type: "added", value: placed, to });
    }
  }
  source.onEnd(original);

  await landing;
  if (!drag.value) return;

  // Show the item under its copy first, a CSS transition of its own would blink through
  overlay = undefined;
  const el = held && item?.el();
  if (el) el.style.transition = "none";
  // Not abort(), the next item may already be pressed and its listeners have to stay
  reset();
  await nextTick();
  if (el) {
    void el.offsetWidth;
    el.style.transition = "";
  }
  held?.box.remove();
}

/** Lays the overlay back over its placeholder. Resolves early when another drag starts. */
function dropOverlay({ box, copy, x, y, lift, rect }: Overlay, item: DraggableItem) {
  if (reducedMotion()) return Promise.resolve();
  const target = layoutRect(item);
  delete copy.dataset.drag;
  copy.style.width = `${target.width}px`;
  copy.style.height = `${target.height}px`;
  if (box.classList.contains("ring-1")) {
    box.style.transition = "box-shadow 200ms ease-out";
    box.classList.remove("ring-1");
  }
  return new Promise<void>((resolve) => {
    const running = [
      animate(x, target.x - rect.x, SPRING),
      animate(y, target.y - rect.y, SPRING),
      animate(lift, 0, LIFT),
    ];
    finishDrop = () => {
      finishDrop = undefined;
      running.forEach((animation) => animation.stop());
      resolve();
    };
    void Promise.all(running).then(() => finishDrop?.());
  });
}

// Pointer

export function press(item: DraggableItem, event: PointerEvent) {
  // An item nested in this one already took the press
  if (handledPress === event) return;
  if (event.button !== 0 || !event.isPrimary) return;

  const target = event.target as HTMLElement;
  const handle = item.handles.value.find((el) => el.contains(target));
  if (item.handles.value.length && !handle) return;
  if (!handle && target.closest(CONTROLS)) return;

  handledPress = event;
  if (item.disabled() || item.list.disabled()) return;
  // The previous item is still landing, let it finish right away
  if (ending) finishDrop?.();
  else if (drag.value) return;

  const start = { x: event.clientX, y: event.clientY };
  const waits = event.pointerType === "touch" && !handle;
  let started = false;
  let frame = 0;
  let last = 0;
  pointer = start;

  const loop = (time: number) => {
    if (last && drag.value && !ending) autoScroll(Math.min(time - last, 32));
    last = time;
    frame = requestAnimationFrame(loop);
  };

  const lift = () => {
    const el = item.el();
    if (started || !el || drag.value) return;
    const rect = layoutRect(item);
    if (!begin(item, "pointer")) return stop();
    started = true;
    overlay = createOverlay(el, rect);
    // Keeps the pointer when Vue moves the pressed element to another list
    try {
      document.documentElement.setPointerCapture(event.pointerId);
    } catch {
      // The pointer is already gone, its end event cleans up
    }
    document.documentElement.style.cursor = "grabbing";
    document.documentElement.style.userSelect = "none";
    window.getSelection()?.removeAllRanges();
    frame = requestAnimationFrame(loop);
    follow();
  };

  const follow = () => {
    overlay?.x.set(pointer.x - start.x);
    overlay?.y.set(pointer.y - start.y);
    track();
  };

  const move = (e: PointerEvent) => {
    if (e.pointerId !== event.pointerId) return;
    pointer = { x: e.clientX, y: e.clientY };
    if (started) return follow();
    if (Math.hypot(pointer.x - start.x, pointer.y - start.y) < THRESHOLD) return;
    if (waits) stop();
    else lift();
  };

  const up = (e: PointerEvent) => {
    if (e.pointerId !== event.pointerId) return;
    if (!started) return stop();
    // The drop is not a click on what was dragged
    const swallow = (click: Event) => {
      click.preventDefault();
      click.stopPropagation();
    };
    window.addEventListener("click", swallow, { capture: true, once: true });
    setTimeout(() => window.removeEventListener("click", swallow, true));
    void finish(e.type === "pointercancel");
  };

  const key = (e: KeyboardEvent) => {
    if (!started || e.key !== "Escape") return;
    // A dialog around the list stays open
    e.preventDefault();
    e.stopImmediatePropagation();
    void finish(true);
  };

  const prevent = (e: Event) => e.preventDefault();
  const preventStarted = (e: Event) => {
    if (started && e.cancelable) e.preventDefault();
  };

  const timer = waits ? setTimeout(lift, HOLD) : undefined;

  function stop() {
    clearTimeout(timer);
    cancelAnimationFrame(frame);
    window.removeEventListener("pointermove", move);
    window.removeEventListener("pointerup", up);
    window.removeEventListener("pointercancel", up);
    window.removeEventListener("keydown", key, true);
    window.removeEventListener("dragstart", prevent, true);
    window.removeEventListener("contextmenu", preventStarted, true);
    target.removeEventListener("touchmove", preventStarted);
    if (started) {
      document.documentElement.style.cursor = "";
      document.documentElement.style.userSelect = "";
    }
    if (stopListening === stop) stopListening = undefined;
  }

  stopListening?.();
  stopListening = stop;
  window.addEventListener("pointermove", move);
  window.addEventListener("pointerup", up);
  window.addEventListener("pointercancel", up);
  window.addEventListener("keydown", key, true);
  // Links and images have a native drag of their own
  window.addEventListener("dragstart", prevent, true);
  window.addEventListener("contextmenu", preventStarted, true);
  // On the target itself: touch events stay with it even after it leaves the page
  target.addEventListener("touchmove", preventStarted, { passive: false });
}

// Keyboard

const ARROWS: Record<string, "left" | "right" | "up" | "down"> = {
  ArrowLeft: "left",
  ArrowRight: "right",
  ArrowUp: "up",
  ArrowDown: "down",
};

/** The nearest entry that lies whole in a direction. */
function towards<T extends { rect: DOMRect }>(
  entries: T[],
  from: DOMRect,
  direction: "left" | "right" | "up" | "down",
) {
  const beyond = entries.filter(({ rect }) => {
    if (direction === "left") return rect.right <= from.left + 1;
    if (direction === "right") return rect.left >= from.right - 1;
    if (direction === "up") return rect.bottom <= from.top + 1;
    return rect.top >= from.bottom - 1;
  });
  return nearest(beyond, center(from));
}

const focusTarget = (item: DraggableItem | undefined) => item?.handles.value[0] ?? item?.el();

async function step(direction: "left" | "right" | "up" | "down") {
  const active = activeItem();
  const current = drag.value;
  if (!active || !current || pending || ending) return;

  const { list, source } = current;
  const rect = layoutRect(active);
  const over =
    list === source && !list.sort()
      ? undefined
      : towards(entriesOf(list).filter((entry) => entry.item !== active), rect, direction);

  if (over) {
    await moveTo(list, over.index);
  } else {
    const others = [...lists]
      .filter((other) => {
        const el = other.el();
        return (
          other !== list &&
          el?.isConnected &&
          !active.el()!.contains(el) &&
          !el.contains(list.el()!) &&
          canEnter(other)
        );
      })
      .map((other) => ({ list: other, rect: other.el()!.getBoundingClientRect() }));
    const next = towards(others, list.el()!.getBoundingClientRect(), direction);
    if (!next) return;
    await moveTo(next.list, entryIndex(next.list, center(rect)));
  }

  if (!drag.value) return;
  // Moving an element in the DOM takes its focus away
  const item = activeItem();
  focusTarget(item)?.focus({ preventScroll: true });
  item?.el()?.scrollIntoView({ block: "nearest", inline: "nearest" });
  const { list: now, value } = drag.value;
  say(now, "moved", indexIn(now, value) + 1, now.values().length);
}

export function keydown(item: DraggableItem, event: KeyboardEvent) {
  // Only the item or its handle itself, not a control inside
  if (event.target !== event.currentTarget || event.key !== " ") return;
  if (drag.value || item.disabled() || item.list.disabled()) return;
  event.preventDefault();
  event.stopPropagation();
  if (!begin(item, "keyboard")) return;

  const { list } = item;
  say(list, "lifted", drag.value!.from + 1, list.values().length);

  const end = async (canceled: boolean, refocus = true) => {
    await finish(canceled);
    if (!refocus) return;
    await nextTick();
    // A canceled item is a new element when it came back from another list
    if (!item.el()?.isConnected) {
      item =
        [...items].find((other) => other.list === list && same(other.value(), item.value())) ?? item;
    }
    if (!document.activeElement || document.activeElement === document.body)
      focusTarget(item)?.focus();
  };

  const key = (e: KeyboardEvent) => {
    if (e === event) return;
    const direction = ARROWS[e.key];
    if (direction) void step(direction);
    else if (e.key === " " || e.key === "Enter") void end(false);
    else if (e.key === "Escape") void end(true);
    else if (e.key === "Tab") return void end(false, false);
    else return;
    e.preventDefault();
    e.stopImmediatePropagation();
  };
  const press = () => void end(false, false);

  stopListening?.();
  window.addEventListener("keydown", key, true);
  window.addEventListener("pointerdown", press, true);
  stopListening = () => {
    window.removeEventListener("keydown", key, true);
    window.removeEventListener("pointerdown", press, true);
  };
}

// Screen readers

let live: HTMLElement | undefined;

function say(
  list: DraggableList,
  event: Parameters<DraggableList["announce"]>[0],
  position: number,
  total: number,
) {
  // Outside of an open dialog the page is hidden from screen readers
  const root = list.el()?.closest("[role=dialog], [role=alertdialog]") ?? document.body;
  if (!live) {
    live = document.createElement("div");
    live.className = "sr-only";
    live.setAttribute("aria-live", "assertive");
  }
  const region = live;
  if (region.parentElement !== root) root.append(region);
  const text = list.announce(event, position, total);
  region.textContent = "";
  // An empty region first, so the same text is read again
  setTimeout(() => (region.textContent = text), 50);
}
