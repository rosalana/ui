import {
  DropdownMenuContentProps,
  DropdownMenuRootEmits,
  DropdownMenuRootProps,
} from "reka-ui";
import { MaybeRef } from "vue";

/** One entry of an actions menu or a context menu. */
export type ActionItem = {
  /** Text of the item. */
  label?: string;
  /** A heading over the items that follow it. */
  heading?: string;
  class?: string;
  onClick?: () => void;
  icon?: string;
  /** A key hint shown on the right, like `⌘C`. */
  shortcut?: string;
  /** A dangerous action, its text and its hover turn red. */
  danger?: boolean;
  /** Makes the item a checkbox in that state. `onClick` changes your state. */
  checked?: boolean;
  disabled?: boolean;
  hidden?: boolean;
  children?: ActionItem[];
  /** Keeps the menu open after the item is chosen. */
  preserve?: boolean;
  divider?: boolean;
};

export interface ActionsProps {
  /** Array of action items */
  items: MaybeRef<ActionItem[]> | (() => MaybeRef<ActionItem[]>);
  /** Custom class for the actions container */
  class?: string;
  /** Optional label for the actions block */
  label?: string;
  /** Whether to show empty state when no actions are available */
  showEmptyState?: boolean;

  /** Dropdown menu root props */
  open?: DropdownMenuRootProps["open"];
  defaultOpen?: DropdownMenuRootProps["defaultOpen"];
  modal?: DropdownMenuRootProps["modal"];

  /** Dropdown menu content props */
  align?: DropdownMenuContentProps["align"];
  side?: DropdownMenuContentProps["side"];
  sideOffset?: DropdownMenuContentProps["sideOffset"];
  sideFlip?: DropdownMenuContentProps["sideFlip"];
  alignFlip?: DropdownMenuContentProps["alignFlip"];
  alignOffset?: DropdownMenuContentProps["alignOffset"];
  arrowPadding?: DropdownMenuContentProps["arrowPadding"];
  avoidCollisions?: DropdownMenuContentProps["avoidCollisions"];
  collisionBoundary?: DropdownMenuContentProps["collisionBoundary"];
  collisionPadding?: DropdownMenuContentProps["collisionPadding"];
  disableUpdateOnLayoutShift?: DropdownMenuContentProps["disableUpdateOnLayoutShift"];
  forceMount?: DropdownMenuContentProps["forceMount"];
  hideWhenDetached?: DropdownMenuContentProps["hideWhenDetached"];
  loop?: DropdownMenuContentProps["loop"];
  positionStrategy?: DropdownMenuContentProps["positionStrategy"];
  prioritizePosition?: DropdownMenuContentProps["prioritizePosition"];
  updatePositionStrategy?: DropdownMenuContentProps["updatePositionStrategy"];
  sticky?: DropdownMenuContentProps["sticky"];
}

export interface ActionsEmits {
  "update:open": DropdownMenuRootEmits["update:open"];
}
