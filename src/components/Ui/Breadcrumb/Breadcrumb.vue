<script setup lang="ts">
import type { PrimitiveProps } from "reka-ui";
import type { ClassValue } from "tailwind-variants";
import { Primitive } from "reka-ui";
import { computed, useSlots } from "vue";
import { Link } from "@inertiajs/vue3";
import { useLocale } from "../../../composables/useLocale";
import type { Crumb } from "./types";
import { useRegisteredBreadcrumbs } from "./useBreadcrumbs";
import BreadcrumbList from "./BreadcrumbList.vue";
import BreadcrumbItem from "./BreadcrumbItem.vue";
import BreadcrumbLink from "./BreadcrumbLink.vue";
import BreadcrumbPage from "./BreadcrumbPage.vue";
import BreadcrumbSeparator from "./BreadcrumbSeparator.vue";
import BreadcrumbEllipsis from "./BreadcrumbEllipsis.vue";
import DropdownMenu from "../DropdownMenu/DropdownMenu.vue";
import DropdownMenuTrigger from "../DropdownMenu/DropdownMenuTrigger.vue";
import DropdownMenuContent from "../DropdownMenu/DropdownMenuContent.vue";
import DropdownMenuItem from "../DropdownMenu/DropdownMenuItem.vue";
import UiIcon from "../Icon/Icon.vue";

interface Props extends PrimitiveProps {
  class?: ClassValue;
  /** Levels to render, the last one is the current page. */
  items?: Crumb[];
  /** Renders the levels set with `useBreadcrumbs(name, …)`. `items` shows until a component sets them. */
  name?: string;
  /** Most levels to show. The ones after the first collapse into a menu. */
  max?: number;
  /** Bound with `@select`: called when a level without `href` is picked, which turns those levels into buttons. */
  onSelect?: (item: Crumb, index: number) => void;
}

const props = defineProps<Props>();

defineSlots<{
  /** Replaces the rendering completely: compose the parts by hand, with the levels from `items` or `name`. */
  default?: (props: { items: Crumb[] }) => any;
}>();

const slots = useSlots();

const { t } = useLocale();

type Level = { item: Crumb; index: number };
type Part = { level: Level } | { hidden: Level[] };

const registered = useRegisteredBreadcrumbs(() => props.name);

const items = computed(() => registered.value ?? props.items ?? []);
const levels = computed<Level[]>(() => items.value.map((item, index) => ({ item, index })));

const parts = computed<Part[]>(() => {
  const all = levels.value;
  if (!props.max || all.length <= props.max) return all.map((level) => ({ level }));

  const tail = Math.max(props.max - 1, 1);
  return [
    { level: all[0] },
    { hidden: all.slice(1, all.length - tail) },
    ...all.slice(all.length - tail).map((level) => ({ level })),
  ];
});

const isCurrent = (level: Level) => level.index === levels.value.length - 1;
</script>

<template>
  <Primitive
    data-slot="breadcrumb"
    :as="as ?? 'nav'"
    :as-child="asChild"
    :aria-label="t('breadcrumb.label')"
    :class="props.class"
  >
    <slot v-if="slots.default" :items="items" />
    <BreadcrumbList v-else>
      <template v-for="(part, i) in parts" :key="'level' in part ? part.level.index : 'hidden'">
        <BreadcrumbSeparator v-if="i > 0" />
        <BreadcrumbItem>
          <DropdownMenu v-if="'hidden' in part">
            <DropdownMenuTrigger as-child>
              <BreadcrumbEllipsis as="button" type="button" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start">
              <template v-for="{ item, index } in part.hidden" :key="index">
                <DropdownMenuItem v-if="item.href" as-child>
                  <Link :href="item.href">
                    <UiIcon v-if="item.icon" :name="item.icon" />
                    {{ item.label }}
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem
                  v-else
                  :disabled="!onSelect"
                  @select="onSelect?.(item, index)"
                >
                  <UiIcon v-if="item.icon" :name="item.icon" />
                  {{ item.label }}
                </DropdownMenuItem>
              </template>
            </DropdownMenuContent>
          </DropdownMenu>

          <BreadcrumbPage v-else-if="isCurrent(part.level)">
            <UiIcon v-if="part.level.item.icon" :name="part.level.item.icon" />
            {{ part.level.item.label }}
          </BreadcrumbPage>

          <BreadcrumbLink v-else-if="part.level.item.href" as-child>
            <Link :href="part.level.item.href">
              <UiIcon v-if="part.level.item.icon" :name="part.level.item.icon" />
              {{ part.level.item.label }}
            </Link>
          </BreadcrumbLink>

          <BreadcrumbLink
            v-else-if="onSelect"
            as="button"
            type="button"
            @click="onSelect(part.level.item, part.level.index)"
          >
            <UiIcon v-if="part.level.item.icon" :name="part.level.item.icon" />
            {{ part.level.item.label }}
          </BreadcrumbLink>

          <span v-else class="inline-flex items-center gap-1.5 px-2 py-1">
            <UiIcon v-if="part.level.item.icon" :name="part.level.item.icon" />
            {{ part.level.item.label }}
          </span>
        </BreadcrumbItem>
      </template>
    </BreadcrumbList>
  </Primitive>
</template>
