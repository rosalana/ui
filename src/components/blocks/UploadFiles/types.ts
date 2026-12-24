export type UploadFilesRejectReason = "type" | "size" | "limit";

export type UploadFilesRejection = {
  file: File;
  reason: UploadFilesRejectReason;
};

/** `waiting` has not been sent yet, `queued` waits for the uploads before it. */
export type UploadFilesStatus = "waiting" | "queued" | "uploading" | "uploaded" | "failed";

/** Options for an Inertia visit or `useHttp`, how it ends decides whether the file is uploaded. */
export type UploadFilesVisit = {
  async: true;
  preserveScroll: true;
  preserveState: true;
  showProgress: false;
  onBefore: () => void;
  onCancelToken: (token: { cancel: () => void }) => void;
  onProgress: (event?: { percentage?: number }) => void;
  onSuccess: (response: unknown) => void;
  onError: (errors: object) => void;
  onCancel: () => void;
  onHttpException: (response: unknown) => void;
  onNetworkError: (error: Error) => void;
  onFinish: () => void;
};

export type UploadFilesContext = {
  /** Pass it as the options of `router.post()` or `useHttp().post()`, the rest is done for you. */
  visit: UploadFilesVisit;
  /** Without a visit: reports how much of the file is sent, in percent. `null` when it isn't known. */
  progress: (percent: number | null) => void;
  /** Without a visit: aborted when the file is removed or the block unmounts. */
  signal: AbortSignal;
};

/** Sends one file, with an Inertia visit or with any promise that rejects when it fails. */
export type UploadFilesHandler = (file: File, context: UploadFilesContext) => unknown;

/** Percent, or the `progress` of an Inertia form as it is. */
export type UploadFilesProgress = number | { percentage?: number } | null | undefined;

export type UploadFilesProps = {
  multiple?: boolean;
  accept?: string;
  /** Maximum size of a single file in bytes. */
  maxSize?: number;
  /** Maximum number of files in the list. */
  maxFiles?: number;
  disabled?: boolean;
  title?: string;
  subtext?: string;
  icon?: string;
  /** Shows image thumbnails instead of file type icons. */
  preview?: boolean;
  /** Sends one file. The block runs it for every file and shows its progress, result and a retry. */
  upload?: UploadFilesHandler;
  /** Sends the files as soon as they are added. Without it they wait for the exposed `start()`. */
  autoUpload?: boolean;
  /**
   * Progress of files the app sends by itself, like `form.progress` of an Inertia form: one for all
   * of them or a function giving each its own. While there is none, `processing` shows a sweeping bar.
   */
  progress?: UploadFilesProgress | ((file: File) => UploadFilesProgress);
};

export type UploadFilesEmits = {
  added: [files: File[]];
  /** `response` is what the server answered, if the file was already uploaded. */
  removed: [file: File, response?: unknown];
  rejected: [rejections: UploadFilesRejection[]];
  uploaded: [file: File, response: unknown];
  failed: [file: File, error: unknown];
};
