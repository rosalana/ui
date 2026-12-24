import { computed, onBeforeUnmount, shallowReactive } from "vue";
import { send, validationMessage } from "./send";
import type { UploadFilesHandler, UploadFilesStatus } from "./types";

/** Files sent at the same time, the rest waits for its turn. */
const CONCURRENCY = 3;

/** How long the full bar stays before the row says the file is uploaded, in ms. */
const FULL_BAR_HOLD = 600;

type Upload = {
  status: UploadFilesStatus;
  /** Percent sent, `null` while it isn't known. */
  progress: number | null;
  /** The bar outlives the upload for a moment, so it's seen running to its end. */
  bar: boolean;
  response?: unknown;
  /** What the server had to say about a refused file. */
  message?: string;
  controller: AbortController;
  finished: Promise<boolean>;
  finish: (uploaded: boolean) => void;
};

/** Sends files one by one through the app's handler and keeps the state of each. */
export function useUploads(options: {
  handler: () => UploadFilesHandler | undefined;
  onUploaded: (file: File, response: unknown) => void;
  onFailed: (file: File, error: unknown) => void;
}) {
  const uploads = shallowReactive(new Map<File, Upload>());
  const queue: File[] = [];
  let running = 0;

  const processing = computed(() =>
    [...uploads.values()].some(({ status }) => status === "queued" || status === "uploading"),
  );

  /** Queues a file, unless it's already on its way or uploaded. Resolves with whether it got there. */
  function start(file: File): Promise<boolean> {
    if (!options.handler()) return Promise.resolve(false);

    const current = uploads.get(file);
    if (current && current.status !== "failed") return current.finished;

    let finish!: (uploaded: boolean) => void;
    const finished = new Promise<boolean>((resolve) => (finish = resolve));

    const upload = shallowReactive<Upload>({
      status: "queued",
      progress: null,
      bar: false,
      controller: new AbortController(),
      finished,
      finish,
    });

    uploads.set(file, upload);
    queue.push(file);
    next();

    return finished;
  }

  function next() {
    while (running < CONCURRENCY && queue.length) {
      const file = queue.shift()!;
      const upload = uploads.get(file);
      if (upload) run(file, upload);
    }
  }

  async function run(file: File, upload: Upload) {
    const { signal } = upload.controller;
    running++;
    upload.status = "uploading";
    upload.bar = true;

    try {
      const response = await send(options.handler()!, file, signal, (percent) => {
        if (upload.status === "uploading") upload.progress = percent;
      });
      if (signal.aborted) return;

      upload.response = response;
      upload.progress = 100;
      upload.status = "uploaded";
      setTimeout(() => (upload.bar = false), FULL_BAR_HOLD);
      options.onUploaded(file, response);
      upload.finish(true);
    } catch (error) {
      if (signal.aborted) return;

      upload.message = validationMessage(error);
      upload.status = "failed";
      upload.bar = false;
      options.onFailed(file, error);
      upload.finish(false);
    } finally {
      running--;
      next();
    }
  }

  /** Forgets a file that left the list and cancels its request. */
  function drop(file: File) {
    const upload = uploads.get(file);
    if (!upload) return;

    uploads.delete(file);
    if (queue.includes(file)) queue.splice(queue.indexOf(file), 1);
    if (upload.status === "queued" || upload.status === "uploading") upload.controller.abort();
    upload.finish(false);
  }

  /** Keeps only the uploads of these files. */
  function keep(files: File[]) {
    [...uploads.keys()].filter((file) => !files.includes(file)).forEach(drop);
  }

  onBeforeUnmount(() => keep([]));

  return { uploads, processing, start, keep };
}
