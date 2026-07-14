import { useState } from "react";
import { Scale, X } from "lucide-react";
import { useLiveQuery } from "dexie-react-hooks";
import { db } from "@/platform/database/database";
import { DEFAULT_USER_ID } from "@/platform/database/entities";
import { addWeightRecord } from "@/platform/database/repositories";
import { useAppStore } from "@/platform/state/app-store";
import { Button } from "@/design-system/components";

export function WeightLogDialog() {
  const open = useAppStore((state) => state.weightLogOpen);
  const setOpen = useAppStore((state) => state.setWeightLogOpen);
  const profile = useLiveQuery(() => db.profiles.get(DEFAULT_USER_ID), []);
  const [value, setValue] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  if (!open) {
    return null;
  }

  const unit = profile?.unitSystem === "imperial" ? "lb" : "kg";

  const submit = async () => {
    const parsed = Number(value);
    if (!Number.isFinite(parsed) || parsed <= 0) {
      setError("Enter a valid weight greater than zero.");
      return;
    }

    setSaving(true);
    setError("");
    try {
      await addWeightRecord(parsed, profile?.unitSystem ?? "metric");
      setValue("");
      setOpen(false);
    } catch {
      setError("Weight could not be saved. Your previous records are unchanged.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="overlay-root command-overlay">
      <button
        aria-label="Close weight entry"
        className="overlay-backdrop"
        onClick={() => setOpen(false)}
        type="button"
      />
      <section
        aria-labelledby="weight-dialog-title"
        aria-modal="true"
        className="weight-dialog"
        role="dialog"
      >
        <header>
          <span className="dialog-icon">
            <Scale />
          </span>
          <div>
            <p className="eyebrow">Body baseline</p>
            <h2 id="weight-dialog-title">Log current weight</h2>
          </div>
          <button
            aria-label="Close"
            className="icon-button"
            onClick={() => setOpen(false)}
            type="button"
          >
            <X />
          </button>
        </header>
        <label className="field">
          <span>Weight</span>
          <span className="numeric-input">
            <input
              autoFocus
              inputMode="decimal"
              min="1"
              onChange={(event) => setValue(event.target.value)}
              placeholder="0.0"
              step="0.1"
              type="number"
              value={value}
            />
            <strong>{unit}</strong>
          </span>
        </label>
        <p className="field-help">
          Saved locally first. You can edit measurement context in Body Analytics.
        </p>
        {error ? <p className="form-error">{error}</p> : null}
        <footer>
          <Button onClick={() => setOpen(false)} variant="ghost">
            Cancel
          </Button>
          <Button disabled={saving} onClick={() => void submit()}>
            {saving ? "Saving..." : "Save weight"}
          </Button>
        </footer>
      </section>
    </div>
  );
}

