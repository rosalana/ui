<script setup lang="ts">
import { useLocale } from "../../../composables/useLocale";
import { computed, nextTick, onBeforeUnmount, shallowReactive, watch } from "vue";
import { AnimatePresence, motion } from "motion-v";
import { UiButton, UiIcon, UiProgress } from "../../index";
import UiDropFile from "../../Ui/DropFile/DropFile.vue";
import type {
  UploadFilesEmits,
  UploadFilesProps,
  UploadFilesRejection,
  UploadFilesStatus,
} from "./types";
import { useUploads } from "./uploads";

const props = withDefaults(defineProps<UploadFilesProps>(), {
  multiple: true,
  accept: "*",
  disabled: false,
  preview: true,
  autoUpload: false,
  progress: undefined,
});

const emit = defineEmits<UploadFilesEmits>();

const { locale, t } = useLocale();

const files = defineModel<File[]>({ default: () => [] });

/**
 * Whether the files are on their way. The app passes `form.processing` when it sends them by itself,
 * or reads it with `v-model:processing` when the block sends them through `upload`.
 */
const processing = defineModel<boolean>("processing", { default: false });

const { uploads, processing: isUploading, start, keep } = useUploads({
  handler: () => props.upload,
  onUploaded: (file, response) => emit("uploaded", file, response),
  onFailed: (file, error) => emit("failed", file, error),
});

watch(isUploading, (value) => (processing.value = value), { flush: "sync" });

// Files also leave the list from outside, like a form reset after it's sent
watch(
  () => [...files.value],
  (current) => {
    keep(current);
    [...previews.keys()].filter((file) => !current.includes(file)).forEach(release);
  },
);

/** Sends every file that waits or failed. Resolves with whether all the files are uploaded. */
async function startAll(): Promise<boolean> {
  const results = await Promise.all(files.value.map(start));
  return results.every(Boolean);
}

defineExpose({ start: startAll });

const statusOf = (file: File): UploadFilesStatus => uploads.get(file)?.status ?? "waiting";

/** Progress of the bar in the row, `undefined` for no bar. */
function progressOf(file: File): number | null | undefined {
  const upload = uploads.get(file);
  if (upload) return upload.bar ? upload.progress : undefined;

  const progress = typeof props.progress === "function" ? props.progress(file) : props.progress;
  const percent = typeof progress === "object" ? progress?.percentage : progress;
  return percent ?? (processing.value && !props.upload ? null : undefined);
}

const percentFormat = computed(
  () => new Intl.NumberFormat(locale.value, { style: "percent", maximumFractionDigits: 0 }),
);

function formatPercent(progress: number): string {
  return percentFormat.value.format(Math.min(100, Math.max(0, progress)) / 100);
}

const spring = { type: "spring", stiffness: 400, damping: 25 } as const;

const fileKey = (file: File) => `${file.name}:${file.size}:${file.lastModified}`;

const isFull = computed(
  () =>
    props.disabled ||
    (props.multiple && props.maxFiles !== undefined && files.value.length >= props.maxFiles),
);

const subtext = computed(() => {
  if (props.subtext) return props.subtext;

  const parts: string[] = [];
  if (props.accept && props.accept !== "*") parts.push(props.accept.split(",").join(", "));
  if (props.maxSize) parts.push(t("uploadFiles.maxSize", { size: formatSize(props.maxSize) }));
  if (props.maxFiles && props.multiple) parts.push(t("uploadFiles.maxFiles", { count: props.maxFiles }));

  return parts.length ? parts.join(" · ") : t("dropFile.subtext");
});

async function add(incoming: File[]) {
  const rejections: UploadFilesRejection[] = [];
  const known = new Set(files.value.map(fileKey));
  const accepted: File[] = [];

  for (const file of incoming) {
    if (known.has(fileKey(file))) continue;

    if (props.maxSize && file.size > props.maxSize) {
      rejections.push({ file, reason: "size" });
      continue;
    }

    known.add(fileKey(file));
    accepted.push(file);
  }

  let next = props.multiple ? [...files.value, ...accepted] : accepted.slice(-1);

  if (props.multiple && props.maxFiles !== undefined && next.length > props.maxFiles) {
    next.slice(props.maxFiles).forEach((file) => rejections.push({ file, reason: "limit" }));
    next = next.slice(0, props.maxFiles);
  }

  const added = next.filter((file) => !files.value.includes(file));

  if (rejections.length) emit("rejected", rejections);
  if (!added.length) return;

  files.value = next;
  emit("added", added);

  if (!props.autoUpload) return;

  // The app may have refused some of them, only those that made it to the list are sent
  await nextTick();
  added.filter((file) => files.value.includes(file)).forEach(start);
}

function reject(rejected: File[]) {
  emit(
    "rejected",
    rejected.map((file) => ({ file, reason: "type" as const })),
  );
}

function remove(file: File) {
  const response = uploads.get(file)?.response;
  files.value = files.value.filter((f) => f !== file);
  emit("removed", file, response);
}

function clear() {
  const removed = files.value.map((file) => ({ file, response: uploads.get(file)?.response }));
  files.value = [];
  removed.forEach(({ file, response }) => emit("removed", file, response));
}

// Object URLs for image thumbnails, released as soon as the file leaves the list.
const previews = shallowReactive(new Map<File, string>());

function previewOf(file: File): string | undefined {
  if (!props.preview || !file.type.startsWith("image/")) return undefined;

  if (!previews.has(file)) previews.set(file, URL.createObjectURL(file));
  return previews.get(file);
}

function release(file: File) {
  const url = previews.get(file);
  if (!url) return;

  URL.revokeObjectURL(url);
  previews.delete(file);
}

onBeforeUnmount(() => previews.forEach((url) => URL.revokeObjectURL(url)));

function iconOf(file: File): string {
  const type = file.type;
  const ext = file.name.split(".").pop()?.toLowerCase() ?? "";

  if (type.startsWith("image/")) return "lucide:file-image";
  if (type.startsWith("video/")) return "lucide:file-video";
  if (type.startsWith("audio/")) return "lucide:file-audio";
  if (type === "application/pdf" || ext === "pdf") return "lucide:file-text";
  if (["zip", "rar", "7z", "tar", "gz"].includes(ext)) return "lucide:file-archive";
  if (["csv", "xls", "xlsx", "ods"].includes(ext)) return "lucide:file-spreadsheet";
  if (["json", "js", "ts", "vue", "php", "html", "css", "xml"].includes(ext)) return "lucide:file-code";
  if (type.startsWith("text/")) return "lucide:file-text";
  return "lucide:file";
}

function formatSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;

  const units = ["KB", "MB", "GB"];
  let size = bytes / 1024;
  let unit = 0;

  while (size >= 1024 && unit < units.length - 1) {
    size /= 1024;
    unit++;
  }

  const digits = size < 10 ? 1 : 0;
  const number = new Intl.NumberFormat(locale.value, {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  }).format(size);

  return `${number} ${units[unit]}`;
}

const totalSize = computed(() => files.value.reduce((sum, file) => sum + file.size, 0));
</script>

<template>
  <div data-slot="upload-files" class="flex w-full flex-col gap-3">
    <UiDropFile
      :title="title"
      :subtext="subtext"
      :icon="icon"
      :multiple="multiple"
      :accept="accept"
      :disabled="isFull"
      @dropped="add"
      @rejected="reject"
    />

    <AnimatePresence>
      <motion.div
        v-if="files.length"
        data-slot="upload-files-header"
        class="flex items-center justify-between px-1 text-xs"
        :initial="{ opacity: 0, y: -4 }"
        :animate="{ opacity: 1, y: 0 }"
        :exit="{ opacity: 0, y: -4 }"
        :transition="spring"
      >
        <span class="text-theme">
          {{ t("uploadFiles.count", { count: files.length }) }}
          · {{ formatSize(totalSize) }}
        </span>
        <UiButton
          v-if="files.length > 1 && !disabled"
          variant="ghost"
          size="xs"
          type="button"
          class="text-theme hover:text-destructive"
          @click="clear"
        >
          {{ t("uploadFiles.clear") }}
        </UiButton>
      </motion.div>
    </AnimatePresence>

    <ul data-slot="upload-files-list" class="flex flex-col gap-2">
      <AnimatePresence :initial="false">
        <motion.li
          v-for="file in files"
          :key="fileKey(file)"
          layout
          data-slot="upload-files-item"
          class="group flex items-center gap-3 rounded-xl border border-border bg-background p-2 pr-2.5 shadow-[0_2px_8px_-3px,0_4px_20px_-4px] shadow-muted/40 dark:shadow-muted/20"
          :initial="{ opacity: 0, y: -8, scale: 0.97 }"
          :animate="{ opacity: 1, y: 0, scale: 1 }"
          :exit="{ opacity: 0, scale: 0.95, transition: { duration: 0.15 } }"
          :transition="spring"
        >
          <div
            data-slot="upload-files-item-icon"
            class="flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-border bg-muted/40 text-primary"
          >
            <img
              v-if="previewOf(file)"
              :src="previewOf(file)"
              :alt="file.name"
              class="size-full object-cover"
            />
            <UiIcon v-else :name="iconOf(file)" class="size-5" />
          </div>

          <div class="min-w-0 flex-1">
            <p
              data-slot="upload-files-item-name"
              class="truncate text-sm font-medium"
              :title="file.name"
            >
              {{ file.name }}
            </p>
            <!-- The bar takes the place of the size, so the row keeps its height -->
            <div class="h-4 text-xs" aria-live="polite">
              <AnimatePresence mode="wait" :initial="false">
                <motion.div
                  v-if="progressOf(file) !== undefined"
                  key="progress"
                  data-slot="upload-files-item-progress"
                  class="flex h-full items-center gap-2"
                  :initial="{ opacity: 0 }"
                  :animate="{ opacity: 1 }"
                  :exit="{ opacity: 0 }"
                  :transition="{ duration: 0.15 }"
                >
                  <UiProgress
                    :model-value="progressOf(file)"
                    :active="(progressOf(file) ?? 0) < 100"
                    :variant="(progressOf(file) ?? 0) >= 100 ? 'success' : 'default'"
                    class="h-1.5 flex-1"
                    :aria-label="t('uploadFiles.uploading', { name: file.name })"
                  />
                  <span
                    v-if="typeof progressOf(file) === 'number'"
                    aria-hidden="true"
                    class="text-theme min-w-9 text-right tabular-nums"
                  >
                    {{ formatPercent(progressOf(file)!) }}
                  </span>
                </motion.div>
                <motion.p
                  v-else
                  :key="statusOf(file)"
                  data-slot="upload-files-item-size"
                  class="text-theme truncate"
                  :initial="{ opacity: 0 }"
                  :animate="{ opacity: 1 }"
                  :exit="{ opacity: 0 }"
                  :transition="{ duration: 0.15 }"
                >
                  <span
                    v-if="statusOf(file) === 'failed'"
                    class="text-destructive"
                    :title="uploads.get(file)?.message"
                  >
                    {{ uploads.get(file)?.message ?? t("uploadFiles.failed") }}
                  </span>
                  <template v-else>
                    {{ formatSize(file.size) }}
                    <template v-if="statusOf(file) === 'queued'">
                      · {{ t("uploadFiles.queued") }}
                    </template>
                    <template v-else-if="statusOf(file) === 'uploaded'">
                      · <span class="text-success">{{ t("uploadFiles.uploaded") }}</span>
                    </template>
                  </template>
                </motion.p>
              </AnimatePresence>
            </div>
          </div>

          <slot
            name="item-actions"
            :file="file"
            :remove="() => remove(file)"
            :status="statusOf(file)"
            :start="() => start(file)"
          />

          <UiButton
            v-if="statusOf(file) === 'failed' && !disabled"
            variant="ghost"
            size="icon-sm"
            type="button"
            class="text-theme"
            :aria-label="t('uploadFiles.retry', { name: file.name })"
            @click="start(file)"
          >
            <UiIcon name="lucide:rotate-cw" />
          </UiButton>

          <UiButton
            v-if="!disabled"
            variant="ghost"
            size="icon-sm"
            type="button"
            class="text-theme hover:text-destructive"
            :aria-label="t('uploadFiles.remove', { name: file.name })"
            @click="remove(file)"
          >
            <UiIcon name="lucide:x" />
          </UiButton>
        </motion.li>
      </AnimatePresence>
    </ul>
  </div>
</template>
