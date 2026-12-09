import { section, type Article } from "../schema";

export default {
  title: "useSonner",
  description:
    "Show notifications and follow asynchronous work with one toast.",
  sections: [
    section(
      "usage",
      "Usage",
      "Call useSonner in any component or script. default, info, success, warning, error and loading take a title or a message object with description, icon, duration, dismissible, onDismiss and onAutoClose, and return the toast's id. The toaster is mounted once by the plugin for the whole app, so there is nothing to render yourself and a second toaster would duplicate the stack. Toasts carry text only, no action button.",
      `import { useSonner } from '@rosalana/ui';

const sonner = useSonner();

const id = sonner.success('Project saved', { description: 'Everyone was notified.' });
sonner.dismiss(id);`,
    ),
    section(
      "promise",
      "Following a promise",
      "promise accepts a promise or a function returning one and shows a loading toast that turns into success or error when it settles. success and error may be functions of the resolved value or the error. It returns the original promise, so the rejection is still yours to catch.",
      `await sonner.promise(saveProject, {
  loading: 'Saving…',
  success: (project) => \`\${project.name} saved\`,
  error: 'Could not save the project',
});`,
    ),
    section(
      "update",
      "Updating and closing",
      "A toast shown with an id that is already open is updated in place, and its timer starts again. dismiss(id) closes one toast, dismiss() closes all of them; onDismiss runs when it was closed by the user or by dismiss, onAutoClose when its duration ran out. Infinity as duration keeps a toast until it is dismissed. Toasts have no action buttons: for actions the user should take, pin them with useDock.",
    ),
    section(
      "stack",
      "How the stack behaves",
      "Toasts stack at the chosen corner, the newest in front. Older ones peek out behind it until the pointer rests on the stack, which expands it; expand keeps it open all the time. At most visible toasts are rendered, the rest wait in the queue. The timers pause while the stack is hovered or the tab is hidden, and a toast can be closed with its close button or by swiping it away.",
    ),
    section(
      "configure",
      "Configuring the toaster",
      "configure merges the given fields into the current configuration. Call it once at startup, or at any time to change the behavior, e.g. after the user picks a position. The defaults are position bottom-right, duration 4000 ms, visible 3 and expand false. A single toast can still set its own duration.",
      `sonner.configure({ position: 'top-center', visible: 4 });`,
    ),
    section(
      "dock",
      "Next to a dock",
      "Docks created with useDock have their own stack at the edge of the same stack, and toasts stack above them. The page can keep its end clear with padding-bottom: var(--dock-height, 0px).",
    ),
  ],
  examples: [
    {
      file: "Position",
      title: "Position",
      description:
        "configure moves the whole stack to any of the six places. The app can offer this as a preference.",
    },
    {
      file: "Stack",
      title: "Stacking",
      description:
        "Five results arrive at once: collapsed, the stack stays compact; expanded, every toast is readable. visible caps how many are rendered.",
    },
    {
      file: "Types",
      title: "Types",
      description:
        "Default, info, success, warning and error toasts, a loading one and a toast with a custom icon. Each can carry a description.",
    },
    {
      file: "Promise",
      title: "A toast for a request",
      description:
        "Saving shows a loading toast that becomes success or error. Turn on the lost connection to see the failure.",
    },
    {
      file: "Update",
      title: "Update a toast by id",
      description:
        "The same id keeps one toast alive for the whole upload, from progress to the final result.",
    },
    {
      file: "Dismiss",
      title: "Dismiss and callbacks",
      description:
        "A reminder that stays until closed. Submitting dismisses it by id, closing it by hand runs onDismiss.",
    },
  ],
} satisfies Article;
