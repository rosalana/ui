<script setup lang="ts">
import { h, type VNode } from "vue";
import { AnimatePresence, LayoutGroup } from "motion-v";
import { keyed } from "./context";

interface Props {
  /** The parts, read from a slot in the parent's own render, so they follow every change. */
  nodes: VNode[];
  /** Keys the parts written one by one by their place. */
  prefix: string;
  /** Every part measures and slides to its new place whenever one comes or goes. */
  group?: boolean;
}

const props = defineProps<Props>();

// A part taken away animates out and gives up its room at once; the ones already there just are
const Parts = (parts: { nodes: VNode[] }) =>
  h(AnimatePresence, { initial: false, mode: "popLayout" }, () => keyed(parts.nodes, props.prefix));
</script>

<template>
  <LayoutGroup v-if="group">
    <Parts :nodes="nodes" />
  </LayoutGroup>
  <Parts v-else :nodes="nodes" />
</template>
