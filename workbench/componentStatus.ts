/**
 * Implementation status of the documentation pages, listed by page id.
 *
 * DONE       — fully implemented according to Rosalana UI standards. Safe to use.
 * WITH_ISSUES — usable, but a problem was found (look, behavior, a bug) and
 *               waits for a fix. Check the affected part before relying on it.
 *               Keyed by page id; the message describes the problem and shows
 *               on the page under the general warning ("" shows nothing more).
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

export const WITH_ISSUES: Record<string, string> = {
  ColorPicker:
    "It needs a redesign, because it doesn't feel compact enough and doesn't display correctly on smaller screens.",
  Combobox: "",
  Switch: "On mobile devices a change of state animates twice for some reason.",
};

export const DEPRECATED: string[] = [
  "useActiveRoute",
  "useAuth",
  "useFetch",
];

// Everything else is NOT implemented.
