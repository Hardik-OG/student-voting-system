import { cn } from "@/shared/lib/cn";

interface ProgressBarProps {
  readonly value: number;
  readonly max?: number;
  readonly label: string;
  readonly tone?: "primary" | "success" | "warning";
  readonly className?: string;
}

export function ProgressBar({
  value,
  max = 100,
  label,
  tone = "primary",
  className
}: ProgressBarProps) {
  const percentage = Math.min(100, Math.max(0, (value / max) * 100));

  return (
    <div
      aria-label={label}
      aria-valuemax={max}
      aria-valuemin={0}
      aria-valuenow={value}
      className={cn("progress-track", className)}
      role="progressbar"
    >
      <span
        className={cn("progress-fill", `progress-${tone}`)}
        style={{ width: `${percentage}%` }}
      />
    </div>
  );
}

