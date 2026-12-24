import { section, type ComponentArticle } from "../schema";

export default {
  category: "Blocks",
  description:
    "File selection with validation, previews, uploading and removable entries.",
  guidance:
    "The model is a File array. Set accept, maxSize (bytes) and maxFiles, and handle rejected to explain type, size or limit failures. The block collects the files to send with a form, or sends each one through your upload function, right away with auto-upload. Image files get a thumbnail, turn it off with :preview=\"false\".",
  sections: [
    section(
      "validation",
      "Validation",
      "accept filters by type, maxSize limits a single file and maxFiles limits the list; when the list is full the drop zone is disabled. Files that fail emit rejected with a list of { file, reason } where reason is type, size or limit, so you can say exactly what went wrong. Valid files from the same drop are still added, and a file already in the list is ignored. added and removed report what changed.",
    ),
    section(
      "single",
      "Single file",
      "With :multiple=\"false\" the list holds one file and a new file replaces it. The model is still an array.",
    ),
    section(
      "upload",
      "Sending the files with a form",
      "Bind the model to an Inertia form field, e.g. v-model=\"form.documents\", and post the form: Inertia sends the files as multipart form data. Pass :processing=\"form.processing\" and :progress=\"form.progress\" to show a bar in every row while the form is being sent. To send it as soon as a file is picked, post the form in added. An Inertia form sends all its files in one request, so they share one progress. progress also takes a percentage, or a function that gets a file and returns its own.",
    ),
    section(
      "auto-upload",
      "Uploading each file on its own",
      "upload is a function that sends one file. The block runs it for every file, three at a time, and shows its progress, the result and a retry button for a file that failed. Pass the visit it gets as the options of router.post or useHttp().post and the row follows the request by itself; removing the file cancels it. The visits are async, so they run side by side and keep the state of the page. visit carries its own callbacks (onSuccess, onError and others), so react to the result with the uploaded and failed events instead of replacing them. auto-upload sends the files as soon as they are added. Without it they wait until you call start() on the component's ref, which sends all that are left and resolves with true once every file is uploaded, or start from the item-actions slot for a single one. Files that were in the model before the block was mounted are never sent by auto-upload.",
    ),
    section(
      "upload-results",
      "Results and errors",
      "uploaded brings the file and the answer of the server: the JSON of useHttp (Inertia 3), typically the id of the saved file for the form, or the Inertia page after router.post. removed brings the same answer, so you can delete a file that is already on the server. When the visit fails, failed brings the errors and the row says so; a validation error from Laravel shows its message. v-model:processing is true while any file is on its way, use it to hold back the submit button. For a request outside Inertia, like a direct upload to a storage, return a promise from upload, call progress(percent) to move the bar and cancel the request by signal.",
    ),
  ],
  examples: [
    {
      file: "Attachments",
      title: "Documents with validation",
      description:
        "PDFs and images up to 5 MB, four at most. Rejected files are explained in a toast, and the form sends the rest with its progress in every row.",
    },
    {
      file: "AutoUpload",
      title: "Automatic upload",
      description:
        "Every file is sent as soon as it's added. Add two or more: the second one fails, so you can try it again.",
    },
    {
      file: "FormUpload",
      title: "Automatic upload with a form",
      description:
        "An Inertia form posted as soon as a file is picked. processing and progress of the form drive the bar.",
    },
    {
      file: "Gallery",
      title: "Image thumbnails",
      description: "Images show a thumbnail. added, removed and rejected tell the app what changed.",
    },
    {
      file: "Single",
      title: "Single and disabled",
      description: "A single file replaces the previous one; a disabled block takes no files.",
    },
    {
      file: "ItemActions",
      title: "Actions on each file",
      description: "The item-actions slot adds your own control to every entry, here to send a file by hand with start.",
    },
  ],
} satisfies ComponentArticle;
