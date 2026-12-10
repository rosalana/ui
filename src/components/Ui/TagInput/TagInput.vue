<script setup lang="ts">
import { ComboboxAnchor, ComboboxRoot, TagsInputRoot } from "reka-ui";
import {
  Comment,
  computed,
  defineComponent,
  Fragment,
  h,
  provide,
  ref,
  useId,
  useSlots,
  useTemplateRef,
  watch,
  type VNode,
} from "vue";
import { animate, AnimatePresence, LayoutGroup } from "motion-v";
import { tv, type ClassValue, type VariantProps } from "tailwind-variants";
import TagInputItem from "./TagInputItem.vue";
import TagInputContent from "./TagInputContent.vue";
import { TAG_INPUT_CONTEXT, type TagInputRejection } from "./context";

// Same frame as UiInput, growing in rows as the tags wrap
const tagInput = tv({
  base: [
    "relative flex min-h-9 w-full flex-wrap items-center gap-1.5 rounded-xl border border-border bg-background px-2 py-1.5 text-sm text-foreground",
    "shadow-[0_2px_8px_-3px,0_4px_20px_-4px] shadow-muted/40",
    "hover:shadow-muted dark:shadow-muted/20 dark:hover:shadow-muted/80",
    "transition-shadow duration-200 ease-out",
    "focus-within:ring-1 focus-within:ring-ring",
    "data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50",
  ],
  variants: {
    variant: {
      default: "",
      destructive: "border-destructive focus-within:ring-destructive",
    },
  },
  defaultVariants: {
    variant: "default",
  },
});

type TagInputVariants = VariantProps<typeof tagInput>;

/** Commas, semicolons and new lines always separate values, in a paste and while typing. */
const SEPARATORS = /[,;\n]+/;

interface Props {
  /** The tags, in order. */
  modelValue?: string[];
  /** The starting tags without v-model. */
  defaultValue?: string[];
  /** What's typed in the input, `v-model:search`. Bind it to search the suggestions on a server. */
  search?: string;
  /** Filters the options of `UiTagInputContent` by what's typed. Off when the app filters them, e.g. on a server. */
  filter?: boolean;
  /** Shows `UiTagInputLoading` instead of the options and `UiTagInputEmpty`. */
  loading?: boolean;
  /** Most tags. A value over it is rejected. */
  max?: number;
  /** A character or pattern that also cuts the typed text into tags, besides commas, semicolons and new lines. */
  delimiter?: string | RegExp;
  /** Checks a typed value before it becomes a tag, like an e-mail format. A rejected value stays in the input. */
  validate?: (value: string) => boolean;
  /** Only values of the options in `UiTagInputContent` can become tags, typed text is matched to them. */
  strict?: boolean;
  disabled?: boolean;
  required?: boolean;
  /** Sends the tags with a native form submit. */
  name?: string;
  variant?: TagInputVariants["variant"];
  class?: ClassValue;
}

const props = withDefaults(defineProps<Props>(), {
  modelValue: undefined,
  search: undefined,
  filter: true,
  loading: false,
  strict: false,
  disabled: false,
  required: false,
  variant: "default",
});

const emit = defineEmits<{
  "update:modelValue": [value: string[]];
  "update:search": [value: string];
  /** A value that didn't become a tag, and why. */
  invalid: [value: string, reason: TagInputRejection];
}>();

/* ---------------------------------------------------------------- state */

// Own copies, so the input also works without v-model
const tags = ref<string[]>([...(props.modelValue ?? props.defaultValue ?? [])]);
watch(
  () => props.modelValue,
  (value) => {
    if (value) tags.value = [...value];
  },
);

function setTags(next: string[]) {
  tags.value = next;
  emit("update:modelValue", next);
}

const search = ref(props.search ?? "");
watch(
  () => props.search,
  (value) => {
    if (value !== undefined) search.value = value;
  },
);
watch(search, (value) => {
  if (value !== props.search) emit("update:search", value);
});

/* ---------------------------------------------------------------- adding */

const options = new Map<string, () => string>();

function registerOption(value: string, label: () => string) {
  options.set(value, label);
  return () => options.delete(value);
}

const same = (a: string, b: string) => a.localeCompare(b, undefined, { sensitivity: "accent" }) === 0;

const rejected = ref(0);
const picked = ref(0);

function reject(value: string, reason: TagInputRejection) {
  rejected.value++;
  emit("invalid", value, reason);
  return false;
}

/** The one way into the tags: typing, a paste and a picked option all pass through here. */
function addValue(raw: string, fromOption: boolean) {
  let value = raw.trim();
  if (!value) return false;
  if (props.max !== undefined && tags.value.length >= props.max) return reject(value, "max");

  if (!fromOption) {
    if (props.strict) {
      // Typed text picks the option whose value or label it spells
      const match = [...options].find(([option, label]) => same(option, value) || same(label(), value));
      if (!match) return reject(value, "strict");
      value = match[0];
    } else if (props.validate && !props.validate(value)) {
      return reject(value, "invalid");
    }
  }

  // "Design" and "design" are one tag
  if (tags.value.some((tag) => same(tag, value))) return reject(value, "duplicate");

  setTags([...tags.value, value]);
  return true;
}

const delimiterPattern = computed(() => {
  const custom = props.delimiter;
  if (!custom) return SEPARATORS;
  const source = custom instanceof RegExp ? custom.source : custom.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return new RegExp(`(?:${SEPARATORS.source}|${source})+`);
});

provide(TAG_INPUT_CONTEXT, {
  tags,
  search,
  rejected,
  picked,
  disabled: computed(() => props.disabled),
  add: (value) => addValue(value, false),
  addMany: (values) => values.filter((value) => value.trim() && !addValue(value, false)).map((value) => value.trim()),
  split: (text) => text.split(delimiterPattern.value),
  hasDelimiter: (text) => delimiterPattern.value.test(text),
  registerOption,
});

// Read by the loading and empty states of the suggestions, shared with UiCommand
provide(
  "commandLoading",
  computed(() => props.loading),
);

/** The combobox of the suggestions picks into the same tags. */
const pickedOptions = computed({
  get: () => tags.value,
  set: (next: string[]) => {
    const added = next.filter((value) => !tags.value.includes(value)).filter((value) => addValue(value, true));
    if (added.length) picked.value++;
  },
});

/** reka-ui only removes tags here (a delete button, Backspace), every addition goes through `addValue`. */
function onTagsChange(next: unknown) {
  if (Array.isArray(next)) setTags(next as string[]);
}

/* ---------------------------------------------------------------- look */

// A shake says "not this one" without words
const frame = useTemplateRef<{ $el: HTMLElement }>("frame");
watch(rejected, () => {
  if (frame.value?.$el) animate(frame.value.$el, { x: [0, -5, 5, -3, 3, 0] }, { duration: 0.35 });
});

// Scopes the sliding highlight of the options to this input
const layoutGroupId = useId();

/*
 * The parts of the slot go to two places:
 * - the tags and the input into the field. The tags come and go with a spring and the rest close
 *   up behind them; AnimatePresence needs keyed children only, so the tags get one of their own.
 * - the suggestions next to the field. reka-ui's tags and options share one kind of collection,
 *   and options inside the field would register as tags, never to be highlighted.
 */
const slots = useSlots();

const flatten = (nodes: VNode[]): VNode[] =>
  nodes.flatMap((node) =>
    node.type === Fragment && Array.isArray(node.children) ? flatten(node.children as VNode[]) : [node],
  );

const slotNodes = () =>
  flatten(slots.default?.({ modelValue: tags.value }) ?? []).filter((node) => node.type !== Comment);

const FieldParts = defineComponent({
  name: "TagInputFieldParts",
  setup() {
    return () => {
      const nodes = slotNodes().filter((node) => node.type !== TagInputContent);
      return [
        h(AnimatePresence, { mode: "popLayout", initial: false }, () => nodes.filter((node) => node.type === TagInputItem)),
        ...nodes.filter((node) => node.type !== TagInputItem),
      ];
    };
  },
});

const SuggestionParts = defineComponent({
  name: "TagInputSuggestionParts",
  setup() {
    return () => slotNodes().filter((node) => node.type === TagInputContent);
  },
});
</script>

<template>
  <ComboboxRoot
    v-model="pickedOptions"
    multiple
    open-on-click
    :ignore-filter="!filter"
    :reset-search-term-on-blur="false"
    :disabled="disabled"
    class="w-full"
  >
    <LayoutGroup :id="layoutGroupId">
      <ComboboxAnchor as-child>
        <TagsInputRoot
          ref="frame"
          data-slot="tag-input"
          :model-value="tags"
          delimiter=""
          :add-on-paste="false"
          :disabled="disabled"
          :required="required"
          :name="name"
          :class="tagInput({ variant, class: props.class })"
          @update:model-value="onTagsChange"
        >
          <FieldParts />
        </TagsInputRoot>
      </ComboboxAnchor>
      <SuggestionParts />
    </LayoutGroup>
  </ComboboxRoot>
</template>
