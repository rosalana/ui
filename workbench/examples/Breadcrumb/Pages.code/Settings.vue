<script setup lang="ts">
import { useBreadcrumbs } from "@rosalana/ui";
import Layout from "@/Layouts/Layout.vue";

defineOptions({ layout: Layout });

// The breadcrumb in the layout shows these levels while this page is open.
useBreadcrumbs("app", [
  { label: "Home", href: "/", icon: "lucide:house" },
  { label: "Settings" },
]);
</script>

<template>
  <h1 class="text-2xl font-semibold">Settings</h1>
</template>
