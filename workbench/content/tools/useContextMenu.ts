import { section, type Article } from "../schema";

export default {
  title: "useContextMenu",
  description: "Give any element a right-click menu of its own.",
  sections: [
    section(
      "usage",
      "Usage",
      "Pass a template ref and the items. The menu is mounted once for the whole app, like useConfirm, and opens at the pointer on a right-click or a long press. No onMounted, no cleanup.",
      `const image = useTemplateRef('image');

useContextMenu(image, [
  { label: 'Download', icon: 'lucide:download', onClick: download },
  { label: 'Delete', icon: 'lucide:trash-2', danger: true, onClick: remove },
]);`,
    ),
    section(
      "cascade",
      "How the menu is found",
      "The menu cascades like CSS: from the right-clicked element up through its parents, the first one with a menu wins. So a menu on a parent covers all of its children, and a child with a menu of its own overrides it. useContextMenu(items) without a target sits at the very top, for the whole page. Where nothing is found, the browser's own menu opens.",
    ),
    section(
      "items",
      "Items",
      "The same ActionItem as in the Actions block: label, icon, shortcut, onClick, disabled, hidden, divider, children, heading, checked, danger and preserve. A function instead of an array runs on every open, so the items follow your state, and it receives the element the menu belongs to. That's how one call covers a whole v-for list.",
    ),
    section(
      "prevent",
      "Keeping the browser's menu",
      "Editable fields and anything under data-prevent-context-menu keep the browser's menu, and so does an item function that returns nothing visible. A second right-click on the same spot opens it too.",
    ),
  ],
  examples: [
    { file: "Image", title: "A photo", description: "Mirror, feature or delete the photo; the empty spot gets a menu of its own to restore it." },
    { file: "Files", title: "A folder of files", description: "The folder's menu covers the empty space, each file's menu its icon and name. New folders and copies fill the folder up to six items." },
    { file: "Chat", title: "Chat messages", description: "Reply, edit, pin and delete depend on the message; the link and the message field keep the browser's menu." },
  ],
} satisfies Article;
