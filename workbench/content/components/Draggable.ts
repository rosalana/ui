import { section, type ComponentArticle } from "../schema";

export default {
  category: "Layout",
  description: "Lists, boards and grids whose items are ordered by dragging.",
  guidance:
    "Bind the array with v-model on UiDraggable and render a UiDraggableItem for each value inside. Both are plain elements without a look of their own, so the layout and the styling stay yours: a column, a row, a wrapping grid or a table all work without a setting. Key the items by an id, never by the index, and keep every value in the list unique.",
  sections: [
    section(
      "saving",
      "Order and saving",
      "v-model changes already while the item is being dragged, that is what makes the others step aside. Save on @change, which comes once after the drop and only when something really changed. It gets { type: \"moved\", value, from, to }; between two lists the first gets \"removed\" with from and the second \"added\" with to. Escape cancels the drag, returns every list to its order from before and emits no change. @start and @end wrap each drag, a canceled one too.",
      `<UiDraggable v-model="tasks" @change="save">
  <UiDraggableItem v-for="task in tasks" :key="task.id" :value="task">
    {{ task.title }}
  </UiDraggableItem>
</UiDraggable>`,
      "vue-html",
    ),
    section(
      "handle",
      "What starts a drag",
      "The whole item does, until there is a UiDraggableHandle in it; then only the handle. A click still works, a drag starts after a few pixels, and text fields and sliders in the item keep the pointer for themselves. On touch an item is picked up by holding it so a swipe scrolls the page, a handle reacts at once. To keep any other part from dragging, add @pointerdown.stop to it. disabled on an item stops it from being picked up, disabled on the list turns the dragging off.",
    ),
    section(
      "groups",
      "More lists",
      "Lists with the same group exchange items. accept says whether a list takes them, also as a function of the value. pull=false keeps the items in their list, pull=\"clone\" leaves them there and gives out copies made by the clone function, which has to give each copy a new id. sort=false keeps the order of the list's own items. Give a list that can be empty a minimum height, so there is somewhere to drop.",
    ),
    section(
      "styling",
      "Styling the drag",
      "The dragged item stays in the list as a placeholder and its copy follows the pointer. The data-drag attribute tells them apart: placeholder is the item in the list, overlay the copy, lifted an item moved with the keyboard, and over the list the item is in. The copy lives in the body, so style it with classes on the item itself, not through its parents. The default slot of an item gets dragging.",
      `<UiDraggableItem
  :value="task"
  class="data-[drag=placeholder]:opacity-20 data-[drag=overlay]:rotate-2"
/>`,
      "vue",
    ),
    section(
      "elements",
      "Your own elements",
      "as sets the rendered element and as-child gives the behavior to the only child, for example UiTableBody and UiTableRow.",
    ),
    section(
      "keyboard",
      "Keyboard",
      "Focus the item or its handle, pick it up with Space, move it with the arrow keys, also to a list next to it, and drop it with Space or Enter. Escape cancels. Screen readers hear each position in the language of the app.",
    ),
  ],
  examples: [
    {
      file: "List",
      title: "List",
      description: "The first step is disabled, @change reports the new order.",
    },
    {
      file: "Handle",
      title: "Handle",
      description: "Only the handle drags, so the inputs stay usable. The switch disables the list.",
    },
    {
      file: "Board",
      title: "Board",
      description: "Columns with the same group exchange their tasks.",
      preview: "fill",
    },
    {
      file: "Clone",
      title: "Clone",
      description: "The palette gives out copies and keeps its own items.",
    },
    { file: "Grid", title: "Grid" },
    {
      file: "Table",
      title: "Table rows",
      description: "as-child makes the table body the list and its rows the items.",
      preview: "fill",
    },
    {
      file: "Nested",
      title: "Nested lists",
      description: "Sections are ordered by their handle, pages move inside and between them.",
    },
  ],
} satisfies ComponentArticle;
