<script setup lang="ts">
import { computed } from "vue";
import { motion } from "motion-v";
import { UiButton, UiIcon } from "@rosalana/ui";
import { normalizeSearch, searchIndex } from "../docs/search";
import { useDocsLocale } from "../docs/locale";

const props = defineProps<{
  /** The missing route, without `#/`. */
  route: string;
}>();

const emit = defineEmits<{ search: [] }>();

const { t } = useDocsLocale();

/** Edits between two names, for a mistyped route. */
function distance(a: string, b: string) {
  let row = Array.from({ length: b.length + 1 }, (_, index) => index);
  for (let i = 1; i <= a.length; i++) {
    const next = [i];
    for (let j = 1; j <= b.length; j++) {
      next[j] = Math.min(row[j] + 1, next[j - 1] + 1, row[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
    row = next;
  }
  return row[b.length];
}

const compact = (value: string) => normalizeSearch(value).replace(/[^a-z0-9]/g, "");

/** Pages named like the last part of the missing route, typos included. */
const suggestions = computed(() => {
  const term = compact(props.route.split("/").filter(Boolean).at(-1) ?? "");
  if (term.length < 2) return [];

  return searchIndex
    .filter((item) => item.type === "page")
    .map((item) => {
      const names = [item.title, ...(item.aliases ?? [])].map((name) => compact(name.replace(/^Ui(?=[A-Z])/, "")));
      const score = Math.min(
        ...names.map((name) => (name.startsWith(term) || term.startsWith(name) ? 0 : distance(term, name))),
      );
      return { item, score };
    })
    .filter(({ score }) => score <= Math.max(1, Math.floor(term.length / 3)))
    .sort((a, b) => a.score - b.score)
    .filter(({ item }, index, all) => all.findIndex((other) => other.item.href === item.href) === index)
    .slice(0, 3)
    .map(({ item }) => item);
});

const spring = { type: "spring", stiffness: 400, damping: 25 } as const;
const rise = (delay: number) => ({
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0 },
  transition: { ...spring, delay },
});
</script>

<template>
  <article class="flex justify-center px-5 pt-[12vh] pb-16">
    <div class="flex w-full max-w-md flex-col items-center text-center">
      <motion.p v-bind="rise(0)" class="mb-2 text-sm font-semibold text-primary">404</motion.p>

      <motion.h1 v-bind="rise(0.05)" class="mb-3 text-3xl font-semibold tracking-tight">
        {{ t("notFound") }}
      </motion.h1>
      <motion.p v-bind="rise(0.1)" class="mb-8 text-theme">
        {{ t("notFoundText") }}
      </motion.p>

      <motion.div v-bind="rise(0.15)" class="flex flex-wrap justify-center gap-2">
        <UiButton as="a" href="#/">
          <UiIcon name="lucide:house" />
          {{ t("goHome") }}
        </UiButton>
        <UiButton variant="outline" @click="emit('search')">
          <UiIcon name="lucide:search" />
          {{ t("notFoundSearch") }}
          <kbd class="ml-1 rounded-md bg-muted px-1.5 font-sans text-xs text-theme">⌘K</kbd>
        </UiButton>
      </motion.div>

      <motion.nav
        v-if="suggestions.length"
        v-bind="rise(0.2)"
        class="mt-10 w-full text-left"
        :aria-label="t('notFoundSuggest')"
      >
        <p class="mb-2 px-1 text-xs font-semibold text-theme">{{ t("notFoundSuggest") }}</p>
        <div class="grid gap-1 rounded-2xl border bg-background p-1.5">
          <a
            v-for="item in suggestions"
            :key="item.href"
            :href="item.href"
            class="group flex min-w-0 items-center gap-3 rounded-xl px-3 py-2.5 transition-colors hover:bg-muted"
          >
            <span class="min-w-0 flex-1">
              <span class="block truncate text-sm font-medium">{{ item.title }}</span>
              <span class="block truncate text-xs text-theme">{{ item.detail }}</span>
            </span>
            <UiIcon
              name="lucide:arrow-right"
              class="size-4 text-theme transition-transform group-hover:translate-x-0.5 group-hover:text-foreground"
            />
          </a>
        </div>
      </motion.nav>
    </div>
  </article>
</template>
