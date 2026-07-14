import clsx from "clsx";
import { AlertCircle, CheckCircle2, Info } from "lucide-react";

const styles = {
  success: "border-civic-200 bg-civic-50 text-civic-900 dark:border-civic-800 dark:bg-civic-950/40 dark:text-civic-100",
  error: "border-red-200 bg-red-50 text-red-800 dark:border-red-900 dark:bg-red-950/40 dark:text-red-100",
  info: "border-ink-200 bg-ink-50 text-ink-800 dark:border-ink-800 dark:bg-ink-900 dark:text-ink-100"
};

const icons = {
  success: CheckCircle2,
  error: AlertCircle,
  info: Info
};

export const Alert = ({ type = "info", children, className }) => {
  const Icon = icons[type];
  return (
    <div className={clsx("flex items-start gap-3 rounded-lg border px-4 py-3 text-sm", styles[type], className)}>
      <Icon className="mt-0.5 h-4 w-4 shrink-0" />
      <div>{children}</div>
    </div>
  );
};
