<script setup lang="ts">
import {
  UiBreadcrumb,
  UiBreadcrumbItem,
  UiBreadcrumbLink,
  UiBreadcrumbList,
  UiBreadcrumbPage,
  UiBreadcrumbSeparator,
  UiIcon,
  type Crumb,
} from "@rosalana/ui";

const crumbs: Crumb[] = [
  { label: "Home", href: "#", icon: "lucide:house" },
  { label: "Documents", href: "#", icon: "lucide:folder" },
  { label: "Q1 report.pdf", icon: "lucide:file-text" },
];
</script>

<template>
  <!-- The slot replaces the rendering; it gets the levels from items or name -->
  <UiBreadcrumb :items="crumbs" v-slot="{ items }">
    <UiBreadcrumbList>
      <template v-for="(crumb, index) in items" :key="crumb.label">
        <UiBreadcrumbSeparator v-if="index > 0">/</UiBreadcrumbSeparator>
        <UiBreadcrumbItem>
          <UiBreadcrumbPage v-if="index === items.length - 1">
            <UiIcon v-if="crumb.icon" :name="crumb.icon" />
            {{ crumb.label }}
          </UiBreadcrumbPage>
          <UiBreadcrumbLink v-else :href="crumb.href">
            <UiIcon v-if="crumb.icon" :name="crumb.icon" />
            {{ crumb.label }}
          </UiBreadcrumbLink>
        </UiBreadcrumbItem>
      </template>
    </UiBreadcrumbList>
  </UiBreadcrumb>
</template>
