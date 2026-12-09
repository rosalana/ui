/**
 * Implementation status of the documentation pages, listed by page id.
 *
 * DONE       — fully implemented according to Rosalana UI standards. Safe to use.
 * UNTOUCHED  — usable but either has minor issues or was never reviewed.
 *              Use with caution and check before relying on it.
 * DEPRECATED — still exported but on its way out. Do not use it in new code.
 *              Applies to any page (components, blocks, composables, helpers)
 *              and takes precedence over the other lists.
 * (absent)   — a Ui component is not implemented. Do NOT use. Must be finished first.
 *              Other pages show no status.
 */

export const DONE: string[] = [
  "Accordion",
  "Alert",
  "AlertDialog",
  "AspectRatio",
  "Avatar",
  "Badge",
  "Breadcrumb",
  "Button",
  "Calendar",
  "Card",
  "Checkbox",
  "Chip",
  "Collapsible",
  "CodeBlock",
  "ColorPicker",
  "ContextMenu",
  "Command",
  "DateInput",
  "Dialog",
  "Dock",
  "DropdownMenu",
  "DropFile",
  "FrameSelection",
  "HoverCard",
  "Icon",
  "Input",
  "Label",
  "Menubar",
  "NavigationMenu",
  "NumberField",
  "Pagination",
  "PinInput",
  "Progress",
  "RadioGroup",
  "Resizable",
  "Popover",
  "ScrollArea",
  "Select",
  "Separator",
  "Sheet",
  "Skeleton",
  "Slider",
  "SmallAlert",
  "Sonner",
  "Switch",
  "Table",
  "Tabs",
  "TimePicker",
  "Toggle",
  "ToggleGroup",
  "Tooltip",
  "Tag",
  "Textarea",
  "Toc",
  "UploadFiles",
  "UploadImage",
];

export const UNTOUCHED: string[] = [
  "Combobox",
];

export const DEPRECATED: string[] = [
  "useActiveRoute",
  "useAuth",
  "useFetch",
];

// Everything else is NOT implemented.
