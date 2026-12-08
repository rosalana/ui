<script setup lang="ts">
import { defineComponent, h, shallowRef } from "vue";
import { UiBreadcrumb, UiButton, useBreadcrumbs, type Crumb } from "@rosalana/ui";

// Pages of an app: Settings sets the levels of the layout's breadcrumb, Home and Profile set none.
// In the app they are page components and the levels link with href; the docs can't visit pages,
// so here a picked level opens the page by @select. The Code tab shows the layout and Settings.
const page = (title: string, crumbs?: Crumb[]) =>
  defineComponent({
    setup() {
      if (crumbs) useBreadcrumbs("app", crumbs);
      return () => h("p", { class: "text-lg font-semibold" }, title);
    },
  });

const pages: Record<string, ReturnType<typeof page>> = {
  Home: page("Home"),
  Settings: page("Settings", [{ label: "Home", icon: "lucide:house" }, { label: "Settings" }]),
  Profile: page("Profile"),
};

const current = shallowRef(pages.Settings);

function visit(crumb: Crumb) {
  current.value = pages[crumb.label];
}
</script>

<template>
  <!-- The layout: the same on every page -->
  <div class="w-full max-w-lg overflow-hidden rounded-2xl border bg-background">
    <header class="flex items-center gap-2 border-b px-3 py-2">
      <UiBreadcrumb
        name="app"
        :items="[{ label: 'Home', icon: 'lucide:house' }]"
        @select="visit"
      />
    </header>
    <main class="grid gap-4 p-5">
      <component :is="current" />
      <div class="flex flex-wrap gap-2">
        <UiButton
          v-for="(component, title) in pages"
          :key="title"
          size="sm"
          variant="outline"
          @click="current = component"
        >
          {{ title }}
        </UiButton>
      </div>
    </main>
  </div>
</template>
