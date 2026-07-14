import { X } from "lucide-react";
import { Button } from "./Button.jsx";

export const Modal = ({ open, title, children, confirmLabel, cancelLabel = "Cancel", onConfirm, onClose, loading }) => {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink-950/60 p-4">
      <div className="w-full max-w-md rounded-lg border border-ink-200 bg-white p-5 shadow-soft dark:border-ink-700 dark:bg-ink-900">
        <div className="flex items-start justify-between gap-4">
          <h2 className="text-lg font-semibold text-ink-950 dark:text-white">{title}</h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-ink-500 hover:bg-ink-100 hover:text-ink-900 dark:hover:bg-ink-800 dark:hover:text-white"
            aria-label="Close dialog"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="mt-4 text-sm leading-6 text-ink-600 dark:text-ink-300">{children}</div>
        <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          <Button type="button" variant="secondary" onClick={onClose} disabled={loading}>
            {cancelLabel}
          </Button>
          {confirmLabel ? (
            <Button type="button" onClick={onConfirm} disabled={loading}>
              {loading ? "Working..." : confirmLabel}
            </Button>
          ) : null}
        </div>
      </div>
    </div>
  );
};
