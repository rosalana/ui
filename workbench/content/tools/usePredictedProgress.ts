import { section, type Article } from "../schema";

export default {
  title: "usePredictedProgress",
  description:
    "Turn coarse, irregular progress updates into a value that moves smoothly all the time.",
  sections: [
    section(
      "usage",
      "Usage",
      "Pass the real progress from 0 to 100, as a ref or a getter, and show the returned value instead. UiProgress does the same with its predict prop; use the composable when a number or another element has to match the bar.",
      `import { ref } from 'vue';
import { usePredictedProgress } from '@rosalana/ui';

const progress = ref<number | null>(0); // updated by polling the job
const predicted = usePredictedProgress(progress);

// <UiProgress :model-value="progress" predict />
// <span>{{ Math.floor(predicted ?? 0) }} %</span>`,
    ),
    section(
      "how",
      "How it predicts",
      "Every real update is stored with its time, and the rate of the last ten gives the expected speed. Until the next update the value keeps going at that speed, easing from the previous speed so it never jerks. When no update comes, it slows down and approaches a limit a quarter of the remaining way ahead, so it never runs far ahead of the real progress and never reaches 100 by itself. A fresh task moves a few percent right away, and once the real value hits 100 the rest runs in a fraction of a second.",
    ),
    section(
      "reset",
      "Starting over",
      "null means no task is running and returns null. A value lower than the previous one starts a new task from that value. On the server and before mount the real value is returned unchanged, so the first render matches on both sides; the prediction starts after mount and stops animating once it settles.",
    ),
  ],
  examples: [
    {
      file: "Export",
      title: "A number that matches the bar",
      description:
        "The percentage follows the same prediction as the bar between coarse server updates.",
    },
  ],
} satisfies Article;
