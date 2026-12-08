<script setup lang="ts">
import { computed, inject, onBeforeUnmount, onMounted, ref, watch } from "vue";
import { tv, type ClassValue } from "tailwind-variants";
import { useLocale } from "../../../composables/useLocale";
import { codeBlockGroupKey } from "./context";
import { highlight } from "./highlight";
import CodeBlockCopy from "./CodeBlockCopy.vue";

const frame = tv({
  variants: {
    // Inside a UiCodeBlockGroup the group draws the frame.
    grouped: {
      false: [
        "overflow-hidden rounded-xl border bg-background text-foreground",
        "shadow-[0_2px_8px_-3px,0_4px_20px_-4px] shadow-muted/40",
      ],
    },
  },
});

const codeArea = tv({
  base: [
    "overflow-x-auto bg-muted/30 font-mono text-[13px] leading-6",
    "[&_pre]:min-w-max [&_pre]:bg-transparent! [&_pre]:p-4 [&_pre]:outline-none",
    "[--code-background:transparent]",
    "[--code-min-l:0] [--code-max-l:0.62] dark:[--code-min-l:0.7] dark:[--code-max-l:1]",
    "[--code-foreground:oklch(from_var(--color-primary)_clamp(var(--code-min-l),calc(l_+_(0.3_-_l)_*_(1_-_min(c_/_0.08,1))),var(--code-max-l))_c_h)]",
    "dark:[--code-foreground:oklch(from_var(--color-primary)_clamp(var(--code-min-l),calc(l_+_(0.9_-_l)_*_(1_-_min(c_/_0.08,1))),var(--code-max-l))_c_h)]",
    "[--code-token-text:var(--color-foreground)] ",
    "[--code-token-function:var(--code-foreground)] [--code-token-parameter:var(--code-foreground)]",
    "[--code-token-constant:var(--code-foreground)]",
    "[--code-token-link:var(--code-foreground)]",
    "[--code-token-keyword:oklch(from_var(--color-primary)_clamp(var(--code-min-l),l,var(--code-max-l))_max(c,0.1)_calc(h_+_sign(mod(100_-_2_*_h,360)_-_180)_*_clamp(90,abs(mod(100_-_2_*_h,360)_-_180),135)))]",
    "[--code-token-string:oklch(from_var(--color-primary)_clamp(var(--code-min-l),l,var(--code-max-l))_max(c,0.1)_calc(h_-_25))]",
    "[--code-token-string-expression:var(--code-token-string)]",
    "[--code-token-comment:var(--color-theme)] [--code-token-punctuation:var(--color-theme)]",
    "[--code-token-inserted:var(--color-foreground)]",
  ],
  variants: {
    lineNumbers: {
      true: [
        "[&_code]:[counter-reset:line]",
        "[&_.line]:before:[counter-increment:line] [&_.line]:before:content-[counter(line)]",
        "[&_.line]:before:mr-5 [&_.line]:before:inline-block [&_.line]:before:w-5",
        "[&_.line]:before:text-right [&_.line]:before:text-theme/60 [&_.line]:before:select-none",
      ],
    },
  },
});

interface Props {
  code: string;
  /** Any language Shiki knows, e.g. `vue`, `ts`, `bash`, `php`. Unknown ones stay plain. */
  language?: string;
  /** Shown in the header, and as the label inside a group. */
  filename?: string;
  lineNumbers?: boolean;
  /** Item value inside a UiCodeBlockGroup. Defaults to the filename or `code`. */
  value?: string;
  /** Label inside a UiCodeBlockGroup. Defaults to the filename or "Code". */
  label?: string;
  class?: ClassValue;
}

const props = withDefaults(defineProps<Props>(), {
  language: "ts",
  lineNumbers: false,
});

const { t } = useLocale();

const group = inject(codeBlockGroupKey, null);
const itemValue = computed(() => props.value ?? props.filename ?? "code");

if (group) {
  const unregister = group.register({
    value: itemValue.value,
    label: props.label ?? props.filename ?? t("codeBlock.code"),
    code: () => props.code,
  });
  onBeforeUnmount(unregister);
}

const shown = computed(() => !group || group.current.value === itemValue.value);

// Server and first render show the plain code in the same layout, highlighting follows in the browser.
const html = ref<string | null>(null);
const lines = computed(() => props.code.replace(/\n$/, "").split("\n"));

let run = 0;
async function render() {
  const current = ++run;
  const result = await highlight(props.code.replace(/\n$/, ""), props.language);
  if (current === run) html.value = result;
}

onMounted(() => {
  render();
  watch(() => [props.code, props.language], render);
});
</script>

<template>
  <div
    v-if="shown"
    data-slot="code-block"
    :class="frame({ grouped: !!group, class: props.class })"
  >
    <div
      v-if="!group"
      data-slot="code-block-header"
      class="flex h-10 items-center justify-between gap-2 border-b pr-1.5 pl-4"
    >
      <span class="truncate font-mono text-xs text-theme">
        {{ filename ?? language }}
      </span>
      <CodeBlockCopy :code="code" />
    </div>

    <div :class="codeArea({ lineNumbers })">
      <div v-if="html" v-html="html" />
      <pre v-else><code><template v-for="(line, i) in lines" :key="i"><span class="line">{{ line }}</span>{{ i < lines.length - 1 ? "\n" : "" }}</template></code></pre>
    </div>
  </div>
</template>
