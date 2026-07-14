export const Loading = ({ label = "Loading" }) => (
  <div className="flex items-center gap-3 text-sm text-ink-600 dark:text-ink-300">
    <span className="h-4 w-4 animate-spin rounded-full border-2 border-civic-600 border-t-transparent" />
    <span>{label}</span>
  </div>
);
