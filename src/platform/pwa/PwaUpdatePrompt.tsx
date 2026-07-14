import { RefreshCw, X } from "lucide-react";
import { useRegisterSW } from "virtual:pwa-register/react";
import { Button } from "@/design-system/components";

export function PwaUpdatePrompt() {
  const {
    needRefresh: [needRefresh, setNeedRefresh],
    updateServiceWorker
  } = useRegisterSW();

  if (!needRefresh) {
    return null;
  }

  return (
    <aside className="update-prompt" role="status">
      <span className="update-prompt-icon">
        <RefreshCw />
      </span>
      <span>
        <strong>Update ready</strong>
        <small>Your local drafts are saved. Reload to use the new version.</small>
      </span>
      <Button onClick={() => void updateServiceWorker(true)} size="sm">
        Reload
      </Button>
      <button
        aria-label="Dismiss update"
        className="icon-button"
        onClick={() => setNeedRefresh(false)}
        type="button"
      >
        <X />
      </button>
    </aside>
  );
}

