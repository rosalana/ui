import type { PrimitiveProps } from "reka-ui";
import type { ClassValue } from "tailwind-variants";

/** What a drag changed in one list, emitted once after the drop. */
export type DraggableChange<T = unknown> =
  /** The value changed its place inside the list. */
  | { type: "moved"; value: T; from: number; to: number }
  /** The value came from another list. */
  | { type: "added"; value: T; to: number }
  /** The value left to another list. */
  | { type: "removed"; value: T; from: number };

export interface DraggableProps<T = unknown> extends PrimitiveProps {
  /** Lists with the same group exchange their items. */
  group?: string;
  /** Whether items may leave to other lists of the group. "clone" keeps them here and gives out copies. */
  pull?: boolean | "clone";
  /** Whether the list takes items of the group, or a function that decides by the value. */
  accept?: boolean | ((value: any) => boolean);
  /** Whether the list's own items can change their order. */
  sort?: boolean;
  /** Makes the copy for pull="clone". Give it an id of its own. A shallow copy by default. */
  clone?: (value: T) => T;
  disabled?: boolean;
  class?: ClassValue;
}
