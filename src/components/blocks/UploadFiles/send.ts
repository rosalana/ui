import type { UploadFilesHandler, UploadFilesVisit } from "./types";

/**
 * Runs the app's handler for one file and tells how it ended. A handler may return a promise, but
 * Inertia's `router` returns nothing and `useHttp` resolves even when the validation fails, so once
 * the handler starts a visit with our options, the callbacks of the visit decide.
 */
export async function send(
  handler: UploadFilesHandler,
  file: File,
  signal: AbortSignal,
  progress: (percent: number | null) => void,
): Promise<unknown> {
  let started = false;
  let succeed!: (response: unknown) => void;
  let fail!: (error: unknown) => void;

  const finished = new Promise<unknown>((resolve, reject) => {
    succeed = resolve;
    fail = reject;
  });
  // Nobody waits for it when the handler itself throws first
  finished.catch(() => {});

  const visit: UploadFilesVisit = {
    async: true,
    preserveScroll: true,
    preserveState: true,
    showProgress: false,
    onBefore: () => {
      started = true;
    },
    onCancelToken: ({ cancel }) => signal.addEventListener("abort", () => cancel(), { once: true }),
    onProgress: (event) => progress(event?.percentage ?? null),
    onSuccess: (response) => succeed(response),
    onError: (errors) => fail(errors),
    onCancel: () => fail(new Error("The upload was cancelled")),
    onHttpException: (response) => fail(response),
    onNetworkError: (error) => fail(error),
    // Inertia 2 has no callback for a server or network error, the visit only finishes
    onFinish: () => fail(new Error("The upload failed")),
  };

  const returned = await handler(file, { visit, progress, signal });
  if (!started) return returned;

  const response = await finished;
  return returned ?? response;
}

/** The first validation message of Inertia's errors, already in the user's language. */
export function validationMessage(error: unknown): string | undefined {
  if (!error || typeof error !== "object" || error instanceof Error || "status" in error) return undefined;
  const first = Object.values(error).flat()[0];
  return typeof first === "string" ? first : undefined;
}
