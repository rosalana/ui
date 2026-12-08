<script setup lang="ts">
import { UiBreadcrumb, type Crumb } from "@rosalana/ui";

// The docs have no Inertia pages, so the levels here have no href and @select does nothing.
// The Code tab shows the levels with href, as in the app.
const crumbs: Crumb[] = [
  { label: "Acme Inc.", icon: "lucide:building-2" },
  { label: "Projects" },
  { label: "Website redesign" },
  { label: "Tasks" },
  { label: "Update the pricing page" },
];

function visit() {}
</script>

<template>
  <div class="grid justify-items-center gap-6">
    <UiBreadcrumb :items="crumbs" @select="visit" />
    <!-- max keeps the first level and the last ones, the rest goes into a menu -->
    <UiBreadcrumb :items="crumbs" :max="3" @select="visit" />
  </div>
</template>
