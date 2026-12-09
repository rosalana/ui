import { section, type Article } from "../schema";

export default {
  title: "useDock",
  description:
    "Actions pinned under the toasts while a condition holds, such as bulk actions for a selection.",
  sections: [
    section(
      "usage",
      "Usage",
      "Call useDock in setup with a condition and the dock's content. The condition and the content may be refs or getters; the dock follows them, e.g. the count of selected items in its title.",
      `import { useDock } from '@rosalana/ui';

useDock(
  () => selected.value.length > 0,
  () => ({
    title: \`\${selected.value.length} selected\`,
    actions: [{ label: 'Archive', onClick: archive }],
  }),
);`,
    ),
    section(
      "lifecycle",
      "When it shows and when it goes",
      "The dock shows while the condition holds and goes away when it stops holding or the component unmounts, e.g. on navigating to another page. The user can't close it: to let them dismiss it, add an action that changes the state, like Clear for a selection. Several docks stack in their own stack like toasts: the newest in front, the older ones peeking out behind it until the pointer rests on the stack.",
    ),
    section(
      "actions",
      "Actions and their result",
      "An action that returns a promise shows a spinner until it settles, and the dock stays until then even if the condition stops holding meanwhile. A success toast shown while an action runs, for example the flash message of the request's response, replaces the dock in place. Without one the dock just leaves. An error toast never replaces it: the state is unchanged, so the dock stays.",
    ),
    section(
      "content",
      "Custom content",
      "Instead of a message, the dock can show anything: pass a component, or a getter returning a VNode made with h(). The content replaces the title, icon and actions, and the dock gives it only its surface and padding. Its behavior is the content's own: a button in it has no spinner and no success toast replaces the dock. The getter follows the refs it reads like any other content, so the content can show live state.",
      `import { h } from 'vue';
import { useDock } from '@rosalana/ui';
import UploadProgress from './UploadProgress.vue';

useDock(uploading, () => h(UploadProgress, { progress: progress.value, onCancel: cancel }));`,
    ),
    section(
      "toasts",
      "Toasts and layout",
      "The docks live in the toast stack, at its edge, and toasts stack above them. The page can keep its end clear of the docks with padding-bottom: var(--dock-height, 0px).",
    ),
  ],
  examples: [
    {
      file: "Selection",
      title: "Bulk actions for a selection",
      description:
        "Select meetings to get the dock. Copy links shows a toast above the dock, which stays while the selection does. Archive waits for the request, then its flash message replaces the dock.",
    },
    {
      file: "Custom",
      title: "Custom content",
      description:
        "Upload the photos to get a dock with a progress bar and Cancel, content the message dock doesn't have. The dock leaves once the upload finishes or is canceled.",
    },
    {
      file: "Condition",
      title: "An action the state offers",
      description:
        "Approve as the last reviewer: each approval shows a toast, and once every reviewer approves, the dock offers to publish the document right where the author is.",
    },
  ],
} satisfies Article;
