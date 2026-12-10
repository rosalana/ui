<script setup lang="ts">
import { TagsInputItem, TagsInputItemDelete, TagsInputItemText } from "reka-ui";
import { computed } from "vue";
import { motion } from "motion-v";
import { tv, type ClassValue } from "tailwind-variants";
import tailwindColors from "tailwindcss/colors";
import type { TailwindColorName } from "../../../plugin";
import { useLocale } from "../../../composables/useLocale";
import UiIcon from "../Icon/Icon.vue";

// Shaped like UiTag, sized to sit in the field
const tagInputItem = tv({
  base: [
    "inline-flex h-6 max-w-full shrink-0 cursor-default items-center gap-1 rounded-lg border pl-2 text-xs font-medium",
    "transition-colors duration-150",
    // Picked with Backspace or the arrows, ready to go
    "data-[state=active]:ring-2 data-[state=active]:ring-offset-1 data-[state=active]:ring-offset-background",
    "data-[disabled]:opacity-50",
  ],
  variants: {
    colored: {
      true: [
        "border-(--tag-border) bg-(--tag-bg) text-(--tag-text) data-[state=active]:ring-(--tag-text)/40",
        "dark:border-(--tag-border-dark) dark:bg-(--tag-bg-dark) dark:text-(--tag-text-dark)",
      ],
      false: "border-border bg-muted text-foreground data-[state=active]:ring-ring/40",
    },
    deletable: {
      true: "pr-0.5",
      false: "pr-2",
    },
  },
});

const tagInputItemDelete = tv({
  base: [
    "grid size-4.5 shrink-0 cursor-pointer place-items-center rounded-md outline-none border border-transparent",
    "opacity-60 transition-[opacity,background-color,scale,border] duration-150",
    "hover:bg-current/5 hover:border-current/20 hover:opacity-100 active:scale-[0.85]",
    "data-[disabled]:pointer-events-none",
  ],
});

interface Props {
  value: string;
  /** A Tailwind color for this tag, like UiTag's. Without it the tag is neutral. */
  color?: TailwindColorName;
  /** A button that removes the tag. */
  deletable?: boolean;
  disabled?: boolean;
  class?: ClassValue;
}

const props = withDefaults(defineProps<Props>(), {
  deletable: true,
  disabled: false,
});

const { t } = useLocale();

const style = computed(() => {
  if (!props.color) return undefined;
  const color = tailwindColors[props.color];
  return {
    "--tag-border": color[200],
    "--tag-bg": color[50],
    "--tag-text": color[600],
    "--tag-text-dark": color[400],
    "--tag-border-dark": color[800],
    "--tag-bg-dark": color[950],
  };
});
</script>

<template>
  <TagsInputItem :value="value" :disabled="disabled" as-child>
    <motion.div
      layout
      data-slot="tag-input-item"
      :class="tagInputItem({ colored: !!color, deletable, class: props.class })"
      :style="style"
      :initial="{ opacity: 0, scale: 0.6 }"
      :animate="{ opacity: 1, scale: 1 }"
      :exit="{ opacity: 0, scale: 0.6 }"
      :transition="{
        type: 'spring',
        stiffness: 400,
        damping: 25,
        // The others closing up behind a removed tag settle without much of a bounce
        layout: { type: 'spring', stiffness: 400, damping: 30 },
      }"
    >
      <TagsInputItemText as-child>
        <span class="truncate"><slot>{{ value }}</slot></span>
      </TagsInputItemText>
      <TagsInputItemDelete
        v-if="deletable"
        as="button"
        data-slot="tag-input-item-delete"
        :aria-label="t('tagInput.remove', { value })"
        :class="tagInputItemDelete()"
      >
        <slot name="delete">
          <UiIcon name="lucide:x" class="size-3" />
        </slot>
      </TagsInputItemDelete>
    </motion.div>
  </TagsInputItem>
</template>
