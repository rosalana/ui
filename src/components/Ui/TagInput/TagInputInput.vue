<script setup lang="ts">
import { ComboboxInput, injectComboboxRootContext, injectListboxRootContext, TagsInputInput } from "reka-ui";
import { inject, nextTick, watch } from "vue";
import { tv, type ClassValue } from "tailwind-variants";
import { useLocale } from "../../../composables/useLocale";
import { TAG_INPUT_CONTEXT } from "./context";

const tagInputInput = tv({
  // Takes the rest of the row, and a row of its own once the tags leave too little room
  base: "h-6 min-w-24 flex-1 bg-transparent px-1 outline-none placeholder:text-theme disabled:cursor-not-allowed",
});

interface Props {
  /** Shown while nothing is typed. Defaults to the "Add a tag" text of the app locale. */
  placeholder?: string;
  autoFocus?: boolean;
  id?: string;
  class?: ClassValue;
}

const props = defineProps<Props>();

const { t } = useLocale();
const context = inject(TAG_INPUT_CONTEXT)!;
const { search } = context;
const combobox = injectComboboxRootContext();
const listbox = injectListboxRootContext();

/*
 * The best match is always ready for Enter, like an autocomplete. reka-ui keeps the highlight
 * on an option that the search has filtered out, or on a picked one that's no longer listed.
 */
watch(combobox.filterSearch, (value) => {
  if (value) nextTick(() => listbox.highlightFirstItem());
});

// A picked option replaces what was typed to find it
watch(context.picked, () => clear());

/** Empties the input and the search of the suggestions after values became tags. */
function clear(rest = "") {
  search.value = rest;
  // After the combobox read the raw input of this same event
  nextTick(() => (combobox.filterSearch.value = rest));
}

/*
 * reka-ui would add the typed text on its own, past `validate` and `strict`. Every way in is
 * handled here instead and the default is prevented, which reka-ui respects.
 */
function onEnter(event: KeyboardEvent) {
  if (event.isComposing) return;
  // A highlighted suggestion is picked by the combobox. reka-ui may still point at an option the
  // search filtered out or a picked one that's gone, Enter then belongs to the typed text.
  if (combobox.highlightedElement.value?.isConnected) return;
  event.preventDefault();
  if (context.add((event.target as HTMLInputElement).value)) clear();
}

// A delimiter typed at the end cuts what's before it into tags
function onInput(event: Event) {
  const data = (event as InputEvent).data;
  if (!data || !context.hasDelimiter(data)) return;
  const parts = context.split((event.target as HTMLInputElement).value);
  const rest = parts.pop() ?? "";
  const left = context.addMany(parts);
  clear(left.length ? left.join(", ") : rest);
}

// A pasted list becomes many tags at once, what can't be added stays in the input to fix
function onPaste(event: ClipboardEvent) {
  const text = event.clipboardData?.getData("text") ?? "";
  if (!context.hasDelimiter(text.trim())) return;
  event.preventDefault();
  const left = context.addMany(context.split(text));
  clear(left.join(", "));
}
</script>

<template>
  <ComboboxInput v-model="search" as-child>
    <TagsInputInput
      :id="id"
      data-slot="tag-input-input"
      :placeholder="props.placeholder ?? t('tagInput.placeholder')"
      :auto-focus="autoFocus"
      :class="tagInputInput({ class: props.class })"
      @keydown.enter="onEnter"
      @input="onInput"
      @paste="onPaste"
    />
  </ComboboxInput>
</template>
