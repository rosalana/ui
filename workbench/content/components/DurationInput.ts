import { section, type ComponentArticle } from "../schema";

export default {
  category: "Date & time",
  description: "How long something takes, from seconds to days.",
  guidance:
    "Bind the duration in seconds with v-model, null is an empty field. For a time of the day use UiDateInput with time or UiTimePicker.",
  sections: [
    section(
      "model",
      "The model",
      "The model is always one number of seconds, 95 shows as 1 min 35 sec. min, max and step are seconds too.",
      `const length = ref<number | null>(1935);
// <UiDurationInput v-model="length" :max="7200" />`,
    ),
    section(
      "units",
      "Units",
      "The field shows the units the value needs. Minutes and seconds are always there, hours and days come once the duration reaches them. Set days, hours, minutes or seconds to false to never show one, its time then stays in the smaller unit: without hours 90 minutes stay 90 min.",
    ),
    section(
      "typing",
      "Typing and keyboard",
      "Every unit is typed on its own, 90 in the minutes turns into 1 hr 30 min once the user leaves it. A colon, a space or the side arrow keys go to the next one, and so does a number nothing can follow. The up and down arrow keys and the buttons change the unit the user is in by one, the minutes when there is none. With step they change the value by that many seconds, or by what the function returns for the value and the direction, 1 or -1. A pasted 32:15 fills the whole field.",
    ),
  ],
  examples: [
    { file: "Basic", title: "Basic", description: "Add some time and watch the units come." },
    { file: "Units", title: "Units", description: "Four fields with the same v-model, each shows other units of it." },
    {
      file: "Limits",
      title: "Limits and steps",
      description: "The buttons go by 30 seconds. A typed value out of min and max is put back when the field is left.",
    },
    { file: "States", title: "States" },
  ],
} satisfies ComponentArticle;
