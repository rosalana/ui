<script setup lang="ts">
import { ref, useTemplateRef } from "vue";
import { UiInput, useContextMenu, useSonner } from "@rosalana/ui";

const sonner = useSonner();
const compact = ref(false);

const board = useTemplateRef("board");
const final = useTemplateRef("final");

// The board has its own menu...
useContextMenu(board, () => [
  { label: "Add match", icon: "lucide:plus", shortcut: "N", onClick: () => sonner.default("New match") },
  { label: "Compact view", checked: compact.value, onClick: () => (compact.value = !compact.value) },
]);

// ...and the nearest element with a menu wins
useContextMenu(final, [
  { label: "Edit result", icon: "lucide:pencil", onClick: () => sonner.default("Editing the final") },
  { label: "Cancel match", icon: "lucide:x", danger: true, onClick: () => sonner.default("Final cancelled") },
]);
</script>

<template>
  <div
    ref="board"
    class="grid w-full max-w-md rounded-2xl border border-dashed border-border p-4"
    :class="compact ? 'gap-1.5' : 'gap-3'"
  >
    <UiInput placeholder="Notes keep the browser's menu" />
    <div ref="final" class="rounded-xl border border-border bg-background px-4 py-3 text-sm">
      <span class="font-medium">Final</span>
      <span class="text-theme"> · Falcons vs Otters</span>
    </div>
    <p class="text-center text-xs text-theme">Right-click the board, the final or the notes</p>
  </div>
</template>
