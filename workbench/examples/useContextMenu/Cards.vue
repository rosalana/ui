<script setup lang="ts">
import { ref, useTemplateRef } from "vue";
import { UiIcon, useContextMenu, useSonner } from "@rosalana/ui";
import type { ActionItem } from "@rosalana/ui";

const sonner = useSonner();

const teams = ref([
  { id: "falcons", name: "Falcons", players: 9, pinned: true },
  { id: "otters", name: "Otters", players: 7, pinned: false },
  { id: "comets", name: "Comets", players: 11, pinned: false },
]);

const cards = useTemplateRef<HTMLElement[]>("cards");

// One call for the whole list: the function gets the card that was right-clicked
useContextMenu(cards, (card): ActionItem[] => {
  const team = teams.value.find((t) => t.id === card.dataset.team)!;
  return [
    { heading: team.name },
    { label: "Open roster", icon: "lucide:users", shortcut: "⌘O", onClick: () => sonner.default(`${team.name} roster`) },
    { label: "Pinned", checked: team.pinned, onClick: () => (team.pinned = !team.pinned) },
    {
      label: "Move to",
      icon: "lucide:folder-input",
      children: [
        { label: "Group A", onClick: () => sonner.default(`${team.name} moved to group A`) },
        { label: "Group B", onClick: () => sonner.default(`${team.name} moved to group B`) },
      ],
    },
    { divider: true },
    { label: "Remove team", icon: "lucide:trash-2", danger: true, onClick: () => sonner.default(`${team.name} removed`) },
  ];
});
</script>

<template>
  <div class="grid w-full max-w-md gap-2">
    <div
      v-for="team in teams"
      :key="team.id"
      ref="cards"
      :data-team="team.id"
      class="flex items-center gap-3 rounded-2xl border border-border px-4 py-3"
    >
      <UiIcon name="lucide:shield" class="size-4 text-theme" />
      <span class="flex-1 text-sm font-medium">{{ team.name }}</span>
      <UiIcon v-if="team.pinned" name="lucide:pin" class="size-3.5 text-primary" />
      <span class="text-xs text-theme">{{ team.players }} players</span>
    </div>
    <p class="text-center text-xs text-theme">Right-click a team, or long-press it on touch</p>
  </div>
</template>
