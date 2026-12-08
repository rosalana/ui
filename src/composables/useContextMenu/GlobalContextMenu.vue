<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from "vue";
import { useBodyScrollLock } from "reka-ui";
import UiContextMenu from "../../components/Ui/ContextMenu/ContextMenu.vue";
import UiContextMenuTrigger from "../../components/Ui/ContextMenu/ContextMenuTrigger.vue";
import UiContextMenuContent from "../../components/Ui/ContextMenu/ContextMenuContent.vue";
import ActionMenuItems from "../../components/blocks/Actions/ActionMenuItems.vue";
import { findMenu, hasVisibleItems, resolveItems, state } from "./state";

/** A second right-click this close (px) and this soon (ms) to the last one opens the browser's menu. */
const REPEAT_DISTANCE = 10;
const REPEAT_TIME = 1000;

/** How long a finger has to rest on an element to open its menu, in ms. */
const LONG_PRESS = 500;

/** A finger moving further than this (px) scrolls, it's no long press. */
const LONG_PRESS_SLOP = 10;

const open = ref(false);

// The page doesn't scroll under an open menu, with the same lock as a modal UiContextMenu.
const scrollLocked = useBodyScrollLock(false);
watch(open, (value) => (scrollLocked.value = value));

// Evaluated while the menu is open, so it follows the state its items read
const items = computed(() =>
  state.items && state.element ? resolveItems(state.items, state.element) : [],
);

/** Opens the menu with the items for `target`. False when there is nothing to show. */
function show(target: Element | null, x: number, y: number) {
  const menu = findMenu(target);
  if (!menu || !hasVisibleItems(resolveItems(menu.items, menu.element))) return false;

  state.items = menu.items;
  state.element = menu.element;

  // reka-ui opens a context menu where its trigger is right-clicked, so the hidden trigger gets the click
  document
    .querySelector("[data-global-context-menu]")
    ?.dispatchEvent(
      new MouseEvent("contextmenu", { clientX: x, clientY: y, bubbles: false, cancelable: true }),
    );
  return true;
}

/**
 * The element under the pointer. While the menu is open the scroll lock turns off pointer events
 * on the page, so the event lands on the root; the element below is looked up for a moment.
 */
function targetAt(event: MouseEvent | PointerEvent) {
  const target = event.target as Element | null;
  if (target !== document.documentElement && target !== document.body) return target;

  const style = document.body.style;
  const previous = style.pointerEvents;
  style.pointerEvents = "auto";
  const element = document.elementFromPoint(event.clientX, event.clientY);
  style.pointerEvents = previous;
  return element;
}

let last = { x: 0, y: 0, time: 0 };
let pressTimer: ReturnType<typeof setTimeout> | undefined;
let press: { x: number; y: number } | null = null;
let pressedAt = 0;

function onContextMenu(event: MouseEvent) {
  const target = targetAt(event);
  // A UiContextMenu of the page's own takes care of itself
  if (target?.closest("[data-slot=context-menu-trigger]")) return;
  // A right-click inside an open menu does nothing, no browser menu over it
  if (target?.closest("[data-slot=context-menu-content], [data-slot=context-menu-sub-content]")) {
    event.preventDefault();
    return;
  }

  // The long press already opened the menu, this is the browser's own long-press event
  if (performance.now() - pressedAt < REPEAT_TIME) {
    event.preventDefault();
    return;
  }

  const now = performance.now();
  const repeat =
    Math.hypot(event.clientX - last.x, event.clientY - last.y) < REPEAT_DISTANCE &&
    now - last.time < REPEAT_TIME;
  last = { x: event.clientX, y: event.clientY, time: now };

  if (repeat) {
    open.value = false;
    last.time = 0;
    return;
  }

  if (show(target, event.clientX, event.clientY)) event.preventDefault();
}

function cancelPress() {
  clearTimeout(pressTimer);
  press = null;
}

function onPointerDown(event: PointerEvent) {
  if (event.pointerType === "mouse") return;
  cancelPress();
  const target = targetAt(event);
  if (target?.closest("[data-slot=context-menu-trigger]")) return;

  press = { x: event.clientX, y: event.clientY };
  pressTimer = setTimeout(() => {
    if (press && show(target, press.x, press.y)) pressedAt = performance.now();
    press = null;
  }, LONG_PRESS);
}

function onPointerMove(event: PointerEvent) {
  if (press && Math.hypot(event.clientX - press.x, event.clientY - press.y) > LONG_PRESS_SLOP) {
    cancelPress();
  }
}

onMounted(() => {
  document.addEventListener("contextmenu", onContextMenu);
  document.addEventListener("pointerdown", onPointerDown);
  document.addEventListener("pointermove", onPointerMove);
  document.addEventListener("pointerup", cancelPress);
  document.addEventListener("pointercancel", cancelPress);
});

onBeforeUnmount(() => {
  cancelPress();
  document.removeEventListener("contextmenu", onContextMenu);
  document.removeEventListener("pointerdown", onPointerDown);
  document.removeEventListener("pointermove", onPointerMove);
  document.removeEventListener("pointerup", cancelPress);
  document.removeEventListener("pointercancel", cancelPress);
});
</script>

<template>
  <!-- Not modal, so a right-click elsewhere closes it and opens the menu of that spot -->
  <UiContextMenu v-model:open="open" :modal="false">
    <UiContextMenuTrigger data-global-context-menu aria-hidden="true" class="pointer-events-none fixed left-0 top-0 size-0" />
    <!-- Focus stays where an item put it, the hidden trigger has nothing to give it back to -->
    <UiContextMenuContent :collision-padding="20" @close-auto-focus.prevent>
      <ActionMenuItems :items="items" menu="context" />
    </UiContextMenuContent>
  </UiContextMenu>
</template>
