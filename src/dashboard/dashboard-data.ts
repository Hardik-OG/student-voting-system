export const dashboardWidgetIds = [
  "tasks",
  "coach",
  "goals",
  "prs",
  "predictions",
  "analytics",
  "quick-actions",
  "activity"
] as const;

export type DashboardWidgetId = (typeof dashboardWidgetIds)[number];

export const quickActions = [
  { id: "workout", label: "Start workout", path: "/workouts" },
  { id: "weight", label: "Log weight", path: null },
  { id: "habit", label: "Complete habit", path: "/habits" },
  { id: "coach", label: "Ask coach", path: "/coach" }
] as const;

