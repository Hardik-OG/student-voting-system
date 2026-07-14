import clsx from "clsx";

export const StatusBadge = ({ open }) => (
  <span
    className={clsx(
      "status-pill",
      open
        ? "bg-civic-100 text-civic-800 dark:bg-civic-900/60 dark:text-civic-100"
        : "bg-red-100 text-red-700 dark:bg-red-950/70 dark:text-red-100"
    )}
  >
    <span className={clsx("h-2 w-2 rounded-full", open ? "bg-civic-600" : "bg-red-600")} />
    {open ? "Open" : "Closed"}
  </span>
);
