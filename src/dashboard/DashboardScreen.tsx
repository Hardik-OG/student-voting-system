import { lazy, Suspense } from "react";
import { useLiveQuery } from "dexie-react-hooks";
import { db } from "@/platform/database/database";
import { DEFAULT_USER_ID } from "@/platform/database/entities";
import { getDayKey } from "@/shared/lib/date";
import { DailyCommandCenter } from "./widgets/DailyCommandCenter";
import { KpiStrip } from "./widgets/KpiStrip";
import { TodayTasksWidget } from "./widgets/TodayTasksWidget";
import { CoachInsightsWidget } from "./widgets/CoachInsightsWidget";
import { GoalProgressWidget } from "./widgets/GoalProgressWidget";
import { PrHighlightsWidget } from "./widgets/PrHighlightsWidget";
import { FuturePredictionsWidget } from "./widgets/FuturePredictionsWidget";
import { QuickActionsWidget } from "./widgets/QuickActionsWidget";
import { RecentActivityWidget } from "./widgets/RecentActivityWidget";
import { Skeleton } from "@/design-system/components";

const AnalyticsSnapshotWidget = lazy(() =>
  import("./widgets/AnalyticsSnapshotWidget").then((module) => ({
    default: module.AnalyticsSnapshotWidget
  }))
);

export function DashboardScreen() {
  const profile = useLiveQuery(() => db.profiles.get(DEFAULT_USER_ID), []);
  const tasks = useLiveQuery(
    () =>
      db.dailyTasks
        .where("[userId+dayKey]")
        .equals([DEFAULT_USER_ID, getDayKey()])
        .toArray(),
    [],
    []
  );
  const weightRecords = useLiveQuery(
    () =>
      db.weightRecords
        .where("userId")
        .equals(DEFAULT_USER_ID)
        .reverse()
        .sortBy("recordedAt"),
    [],
    []
  );
  const activities = useLiveQuery(
    () =>
      db.activities
        .where("userId")
        .equals(DEFAULT_USER_ID)
        .reverse()
        .sortBy("occurredAt"),
    [],
    []
  );

  if (!profile) {
    return (
      <div className="page-stack">
        <Skeleton className="dashboard-command-skeleton" />
        <div className="kpi-strip">
          {Array.from({ length: 4 }, (_, index) => (
            <Skeleton className="kpi-card-skeleton" key={index} />
          ))}
        </div>
      </div>
    );
  }

  const completedTasks = tasks.filter((task) => task.completedAt).length;
  const disciplineScore = tasks.length
    ? Math.round((completedTasks / tasks.length) * 100)
    : 0;
  const baselineProgress = Math.min(
    100,
    Math.round(
      ((profile.displayName !== "Ascendant" ? 1 : 0) +
        (weightRecords.length > 0 ? 1 : 0) +
        (completedTasks > 0 ? 1 : 0)) /
        3 *
        100
    )
  );

  return (
    <div className="page-stack">
      <DailyCommandCenter profile={profile} tasks={tasks} />
      <KpiStrip
        currentStreak={completedTasks > 0 ? 1 : 0}
        disciplineScore={disciplineScore}
        latestWeight={weightRecords[0]}
        profile={profile}
      />
      <div className="dashboard-grid">
        <TodayTasksWidget tasks={tasks} />
        <CoachInsightsWidget baselineComplete={baselineProgress === 100} />
        <GoalProgressWidget />
        <PrHighlightsWidget />
        <FuturePredictionsWidget baselineProgress={baselineProgress} />
        <Suspense
          fallback={<Skeleton className="widget widget-analytics" />}
        >
          <AnalyticsSnapshotWidget
            profile={profile}
            weightRecords={weightRecords}
          />
        </Suspense>
        <QuickActionsWidget />
        <RecentActivityWidget activities={activities.slice(0, 6)} />
      </div>
    </div>
  );
}
