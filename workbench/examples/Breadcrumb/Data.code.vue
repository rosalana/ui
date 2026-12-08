<script setup lang="ts">
import { UiBreadcrumb, type Crumb } from "@rosalana/ui";

const crumbs: Crumb[] = [
  { label: "Acme Inc.", href: "/", icon: "lucide:building-2" },
  { label: "Projects", href: "/projects" },
  { label: "Website redesign", href: "/projects/12" },
  { label: "Tasks", href: "/projects/12/tasks" },
  { label: "Update the pricing page" },
];
</script>

<template>
  <div class="grid justify-items-center gap-6">
    <UiBreadcrumb :items="crumbs" />
    <!-- max keeps the first level and the last ones, the rest goes into a menu -->
    <UiBreadcrumb :items="crumbs" :max="3" />
  </div>
</template>
