<script setup lang="ts">
import { UiBreadcrumb } from "@rosalana/ui";
</script>

<template>
  <div class="min-h-screen">
    <header class="flex items-center border-b px-4 py-3">
      <!-- Shows the levels of the open page, Home on pages that set none -->
      <UiBreadcrumb name="app" :items="[{ label: 'Home', href: '/', icon: 'lucide:house' }]" />
    </header>
    <main class="p-6">
      <slot />
    </main>
  </div>
</template>
