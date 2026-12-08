<script setup lang="ts">
import { ref } from "vue";
import {
  UiBadge,
  UiCollapsible,
  UiCollapsibleContent,
  UiCollapsibleTrigger,
  UiIcon,
} from "@rosalana/ui";

const groups = [
  {
    title: "Projects",
    icon: "lucide:folder",
    open: true,
    links: ["All projects", "Recent", "Archived"],
  },
  {
    title: "Team",
    icon: "lucide:users",
    open: false,
    links: ["Members", "Invitations", "Roles"],
  },
  {
    title: "Billing",
    icon: "lucide:credit-card",
    open: false,
    disabled: true,
    links: [],
  },
];

const current = ref("All projects");
</script>

<template>
  <nav class="w-full max-w-60 space-y-1 rounded-2xl border bg-background p-2">
    <UiCollapsible
      v-for="group in groups"
      :key="group.title"
      :default-open="group.open"
      :disabled="group.disabled"
    >
      <UiCollapsibleTrigger
        :chevron="!group.disabled"
        class="w-full justify-between rounded-xl px-3 py-2 hover:bg-muted/60 hover:text-foreground"
      >
        <span class="flex items-center gap-2.5">
          <UiIcon :name="group.icon" class="size-4 text-theme" />
          {{ group.title }}
        </span>
        <UiBadge v-if="group.disabled" size="sm" variant="outline" class="ml-auto">Admins</UiBadge>
      </UiCollapsibleTrigger>

      <UiCollapsibleContent class="ml-5 space-y-0.5 border-l py-1 pl-3">
        <a
          v-for="link in group.links"
          :key="link"
          href="#"
          class="block rounded-lg px-3 py-1.5 text-sm transition-colors"
          :class="current === link ? 'bg-primary/10 font-medium text-primary' : 'text-theme hover:text-foreground'"
          @click.prevent="current = link"
        >
          {{ link }}
        </a>
      </UiCollapsibleContent>
    </UiCollapsible>
  </nav>
</template>
