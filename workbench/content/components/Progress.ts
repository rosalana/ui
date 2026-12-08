import { section, type ComponentArticle } from "../schema";

export default {
  category: "Feedback",
  description: "Show the completion of a task, known or not yet known.",
  guidance:
    "Bind model-value to a value from 0 to max (100 by default) and label the bar, either with aria-label or with visible text next to it. variant colors the bar by meaning; switch it to success when the task finishes. null means the progress is not known yet.",
  sections: [
    section(
      "when",
      "Use for a running task",
      "Progress describes a task like an upload, an export or a multi-step form. The bar glides between values and gives a short pulse when it fills up. A value of null shows a bar sweeping across the track, for the moment before the task can measure itself. For content that is loading, use Skeleton.",
    ),
    section(
      "predict",
      "Predicted progress",
      "A server job polled every few seconds moves in coarse jumps with long pauses between them, which reads as stuck. predict keeps the bar moving at the measured rate between the updates, slows it down as it runs ahead of the real value and never lets it reach the end before the task does. A fresh task gets a small head start and a finished one runs to the end quickly, because a quick start and a quick end are what make a wait feel short. The screen reader still gets the real value. To show a number that matches the bar, use usePredictedProgress.",
    ),
    section(
      "active",
      "Active sheen",
      "active runs a soft sheen backwards over the bar while the task is running. A pattern moving against the direction of the progress makes the same wait feel shorter. Leave it off for bars that are a value rather than a task, like a quota or a score.",
    ),
  ],
  examples: [
    { file: "Variants", title: "Variants", description:
      "The color follows the meaning of the value." },
    { file: "Upload", title: "Upload", description:
      "An active upload that turns green and pulses once it is done." },
    { file: "Predict", title: "Predicted progress", description:
      "The same coarse server updates, raw and with predict." },
    { file: "Indeterminate", title: "Unknown progress", description:
      "null sweeps across the track until the task can report its progress." },
    { file: "Steps", title: "Multi-step form", description:
      "Progress as the share of finished steps." },
  ],
} satisfies ComponentArticle;
