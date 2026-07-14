import { Activity, ArrowUpRight } from "lucide-react";
import type { ActivityEntry } from "@/platform/database/entities";
import { Card, CardHeader, EmptyState } from "@/design-system/components";
import { relativeTime } from "@/shared/lib/date";

interface RecentActivityWidgetProps {
  readonly activities: readonly ActivityEntry[];
}

export function RecentActivityWidget({
  activities
}: RecentActivityWidgetProps) {
  return (
    <Card className="widget widget-activity">
      <CardHeader
        description="A local, auditable record of meaningful actions."
        eyebrow="Timeline"
        title="Recent activity"
      />
      {activities.length ? (
        <div className="activity-list">
          {activities.map((activity) => (
            <article key={activity.id}>
              <span className="activity-marker"><Activity /></span>
              <span>
                <strong>{activity.title}</strong>
                <p>{activity.detail}</p>
                <small>{relativeTime(activity.occurredAt)}</small>
              </span>
              <ArrowUpRight />
            </article>
          ))}
        </div>
      ) : (
        <EmptyState
          description="Workouts, measurements, goals, and completed tasks will build your history."
          icon={<Activity />}
          title="Your activity timeline begins here"
        />
      )}
    </Card>
  );
}

