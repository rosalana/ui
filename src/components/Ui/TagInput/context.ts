import type { InjectionKey, Ref } from "vue";

/** Why a value didn't become a tag, see the `invalid` event of `UiTagInput`. */
export type TagInputRejection = "invalid" | "duplicate" | "max" | "strict";

export interface TagInputContext {
  /** The tags, in order. */
  tags: Ref<string[]>;
  /** What's typed in the input, also the search of the suggestions. */
  search: Ref<string>;
  /** Bumped on every rejected value, the frame shakes on it. */
  rejected: Ref<number>;
  /** Bumped when an option became a tag, the input empties on it. */
  picked: Ref<number>;
  disabled: Ref<boolean>;
  /** Adds a typed value, checked against `max`, duplicates, `strict` and `validate`. */
  add: (value: string) => boolean;
  /** Adds every value of a pasted or typed list and returns the ones that didn't make it. */
  addMany: (values: string[]) => string[];
  /** Splits text into values on commas, semicolons, new lines and the `delimiter`. */
  split: (text: string) => string[];
  /** Whether typing the given text should cut it into tags. */
  hasDelimiter: (text: string) => boolean;
  /** The options in the suggestions register here, so `strict` knows what may be typed. */
  registerOption: (value: string, label: () => string) => () => void;
}

export const TAG_INPUT_CONTEXT: InjectionKey<TagInputContext> = Symbol("TagInputContext");
