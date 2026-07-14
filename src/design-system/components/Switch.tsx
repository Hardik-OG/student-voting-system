import { cn } from "@/shared/lib/cn";

interface SwitchProps {
  readonly checked: boolean;
  readonly label: string;
  readonly description?: string;
  readonly onChange: (checked: boolean) => void;
  readonly disabled?: boolean;
}

export function Switch({
  checked,
  label,
  description,
  onChange,
  disabled = false
}: SwitchProps) {
  return (
    <label className={cn("switch-row", disabled && "opacity-50")}>
      <span>
        <span className="switch-label">{label}</span>
        {description ? (
          <span className="switch-description">{description}</span>
        ) : null}
      </span>
      <input
        checked={checked}
        className="sr-only"
        disabled={disabled}
        onChange={(event) => onChange(event.target.checked)}
        type="checkbox"
      />
      <span aria-hidden="true" className={cn("switch", checked && "switch-on")}>
        <span className="switch-thumb" />
      </span>
    </label>
  );
}

