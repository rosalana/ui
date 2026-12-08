import { section, type Article } from "../schema";

export default {
  title: "useContextMenu",
  description: "Give any element a right-click menu of its own.",
  sections: [
    section(
      "usage",
      "Usage",
      "Pass a template ref and the items. The menu is mounted once for the whole app, like useConfirm, and opens at the pointer on a right-click or a long press. The element is picked up once it renders and let go when the component unmounts, so there is no need for onMounted.",
      `import { useTemplateRef } from 'vue';
import { useContextMenu } from '@rosalana/ui';

const card = useTemplateRef('card');

useContextMenu(card, [
  { label: 'Open', icon: 'lucide:folder-open', shortcut: '⌘O', onClick: open },
  { divider: true },
  { label: 'Delete', icon: 'lucide:trash-2', danger: true, onClick: remove },
]);`,
    ),
    section(
      "items",
      "Items",
      "Items are the same ActionItem as in the Actions block: label, icon, shortcut, onClick, disabled, hidden, divider, children for a submenu, heading for a title over the items that follow, checked for a checkbox item, danger for a destructive one and preserve to keep the menu open. Pass a function instead of an array and it runs every time the menu opens, so the items follow your data. A template ref inside v-for is a list of elements: register them all with one call, and the function receives the element that was right-clicked.",
    ),
    section(
      "which",
      "Which menu opens",
      "The nearest element with a menu wins, so a card inside a board shows the card's menu. useContextMenu(items) without a target gives the whole page a menu. Where no menu applies, the browser's own menu opens, and so it does in inputs and other editable fields, which need copy and paste, and on a second right-click on the same spot.",
    ),
  ],
  examples: [
    {
      file: "Cards",
      title: "A menu for every card",
      description: "One call for a v-for list; the items follow the right-clicked team.",
    },
    {
      file: "Board",
      title: "Nested areas",
      description: "The board and the final each have a menu, the notes keep the browser's.",
    },
  ],
} satisfies Article;
