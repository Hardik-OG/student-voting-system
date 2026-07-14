import clsx from "clsx";
import { createElement } from "react";

const variants = {
  primary: "bg-civic-700 text-white hover:bg-civic-800 focus:ring-civic-500/30 dark:bg-civic-500 dark:text-ink-950 dark:hover:bg-civic-400",
  secondary:
    "border border-ink-200 bg-white text-ink-800 hover:bg-ink-50 focus:ring-ink-500/15 dark:border-ink-700 dark:bg-ink-900 dark:text-ink-100 dark:hover:bg-ink-800",
  danger: "bg-red-600 text-white hover:bg-red-700 focus:ring-red-500/25",
  ghost: "text-ink-700 hover:bg-ink-100 focus:ring-ink-500/15 dark:text-ink-200 dark:hover:bg-ink-800",
  warning: "bg-brass-400 text-ink-950 hover:bg-brass-300 focus:ring-brass-500/25"
};

export const Button = ({
  as: Component = "button",
  variant = "primary",
  size = "md",
  className,
  children,
  ...props
}) =>
  createElement(
    Component,
    {
      className: clsx(
      "inline-flex items-center justify-center gap-2 rounded-lg font-semibold outline-none transition focus:ring-4 disabled:cursor-not-allowed disabled:opacity-60",
      size === "sm" ? "min-h-9 px-3 text-sm" : "min-h-11 px-4 text-sm",
      variants[variant],
      className
      ),
      ...props
    },
    children
  );
