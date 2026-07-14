import { useMemo } from "react";
import { BarChart3 } from "lucide-react";
import type { UserProfile, WeightRecord } from "@/platform/database/entities";
import { Button, Card, CardHeader, EmptyState } from "@/design-system/components";
import { EChart, type AscensionChartOption } from "@/intelligence/analytics/EChart";
import { useAppStore } from "@/platform/state/app-store";

interface AnalyticsSnapshotWidgetProps {
  readonly profile?: UserProfile;
  readonly weightRecords: readonly WeightRecord[];
}

export function AnalyticsSnapshotWidget({
  profile,
  weightRecords
}: AnalyticsSnapshotWidgetProps) {
  const setWeightLogOpen = useAppStore((state) => state.setWeightLogOpen);
  const chartOption = useMemo<AscensionChartOption>(() => {
    const values = weightRecords
      .slice()
      .reverse()
      .map((record) =>
        profile?.unitSystem === "imperial"
          ? record.valueKg * 2.2046226218
          : record.valueKg
      );
    const labels = weightRecords
      .slice()
      .reverse()
      .map((record) =>
        new Intl.DateTimeFormat(undefined, {
          month: "short",
          day: "numeric"
        }).format(new Date(record.recordedAt))
      );

    return {
      animationDuration: 350,
      grid: { top: 20, left: 8, right: 8, bottom: 24, containLabel: true },
      tooltip: { trigger: "axis" },
      xAxis: {
        type: "category",
        data: labels,
        boundaryGap: false,
        axisLine: { lineStyle: { color: "rgba(148,163,184,.18)" } },
        axisLabel: { color: "#94a3b8" }
      },
      yAxis: {
        type: "value",
        scale: true,
        axisLabel: { color: "#94a3b8" },
        splitLine: { lineStyle: { color: "rgba(148,163,184,.10)" } }
      },
      series: [
        {
          type: "line",
          data: values,
          smooth: true,
          symbolSize: 8,
          lineStyle: { color: "#6366f1", width: 3 },
          itemStyle: { color: "#8b5cf6" },
          areaStyle: { color: "rgba(99,102,241,.12)" }
        }
      ]
    };
  }, [profile?.unitSystem, weightRecords]);

  return (
    <Card className="widget widget-analytics">
      <CardHeader
        description="Observed data only. Predictions remain visually separate."
        eyebrow="Last 30 days"
        title="Analytics snapshot"
      />
      {weightRecords.length ? (
        <>
          <div className="analytics-legend">
            <span><i className="legend-indigo" /> Body weight</span>
            <small>{profile?.unitSystem === "imperial" ? "lb" : "kg"}</small>
          </div>
          <EChart
            ariaLabel="Body weight trend from locally recorded measurements"
            option={chartOption}
          />
        </>
      ) : (
        <EmptyState
          action={
            <Button
              onClick={() => setWeightLogOpen(true)}
              size="sm"
              variant="secondary"
            >
              Log first measurement
            </Button>
          }
          description="Your verified trends will appear after the first measurement."
          icon={<BarChart3 />}
          title="Create your first data point"
        />
      )}
    </Card>
  );
}

