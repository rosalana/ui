<script setup lang="ts">
import { h, inject, TransitionGroup, type VNode } from "vue";
import { animate, AnimatePresence, LayoutGroup } from "motion-v";
import { CHAT_CONTEXT, keyed } from "./context";
import { CHAT_POP, CHAT_SETTLE } from "./styles";

interface Props {
  /** The parts, read from a slot in the parent's own render, so they follow every change. */
  nodes: VNode[];
  /** Keys the parts written one by one by their place. */
  prefix: string;
  /** The messages of the chat: every one measures and slides to its new place whenever one comes or goes. */
  group?: boolean;
}

const props = defineProps<Props>();

/*
 * The parts there when the chat mounted, its history, just are; in a message that came later, like
 * the avatar of someone who started typing, they come in as they do anywhere else.
 */
const chat = inject(CHAT_CONTEXT, undefined);
const initial = chat?.ready.value ?? false;

/*
 * A message taken away stays where it is and folds up, the gap next to it with it: the chat keeps
 * to its bottom, so the messages above close up as it shrinks, on their own. It leaves as a new one
 * comes, the other way round. Played here, not by motion, which would move the others once more
 * after it's gone.
 */
function fold(el: Element, done: () => void) {
  const part = el as HTMLElement;
  const gap = parseFloat(getComputedStyle(part.parentElement ?? part).rowGap) || 0;
  const margin = part.previousElementSibling ? "marginTop" : "marginBottom";
  // Played by the browser like the status opening its room, so both start on the same frame
  const closing = part.animate(
    [
      { height: `${part.offsetHeight}px`, [margin]: "0px" },
      { height: "0px", [margin]: `${-gap}px` },
    ],
    { ...CHAT_SETTLE, fill: "forwards" },
  );
  if (part.dataset.slot === "chat-message") animate(part, { opacity: 0, scale: 0.6, y: 8 }, CHAT_POP);
  else animate(part, { opacity: 0 }, CHAT_POP);
  closing.finished.then(done);
}

// A part of a message taken away animates out and gives up its room at once
const Parts = (parts: { nodes: VNode[] }) =>
  props.group
    ? h(TransitionGroup, { css: false, onLeave: fold }, () => keyed(parts.nodes, props.prefix))
    : h(AnimatePresence, { initial, mode: "popLayout" }, () => keyed(parts.nodes, props.prefix));
</script>

<template>
  <LayoutGroup v-if="group">
    <Parts :nodes="nodes" />
  </LayoutGroup>
  <Parts v-else :nodes="nodes" />
</template>
