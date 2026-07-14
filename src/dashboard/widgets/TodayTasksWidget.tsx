import { Check, Circle, ListTodo } from "lucide-react";
import type { DailyTask } from "@/platform/database/entities";
import { toggleDailyTask } from "@/platform/database/repositories";
import { Badge, Card, CardHeader, EmptyState } from "@/design-system/components";

interface TodayTasksWidgetProps {
  readonly tasks: readonly DailyTask[];
}

const periodOrder: DailyTask["period"][] = [
  "morning",
  "afternoon",
  "evening",
  "anytime"
];

export function TodayTasksWidget({ tasks }: TodayTasksWidgetProps) {
  const sorted = [...tasks].sort(
    (a, b) => periodOrder.indexOf(a.period) - periodOrder.indexOf(b.period)
  );

  return (
    <Card className="widget widget-tasks">
      <CardHeader
        description="The shortest path to a complete day."
        eyebrow="Execution"
        title="Today's tasks"
      />
      {sorted.length ? (
        <div className="task-list">
          {sorted.map((task) => {
            const completed = Boolean(task.completedAt);
            return (
              <button
                aria-pressed={completed}
                className="task-row"
                key={task.id}
                onClick={() => void toggleDailyTask(task.id, !completed)}
                type="button"
              >
                <span className={completed ? "task-check task-check-done" : "task-check"}>
                  {completed ? <Check /> : <Circle />}
                </span>
                <span className="task-copy">
                  <strong>{task.title}</strong>
                  <small>{task.period}</small>
                </span>
                <Badge tone={task.priority === "high" ? "warning" : "neutral"}>
                  {task.category}
                </Badge>
              </button>
            );
          })}
        </div>
      ) : (
        <EmptyState
          description="Scheduled actions and habits will appear here."
          icon={<ListTodo />}
          title="No tasks scheduled"
        />
      )}
    </Card>
  );
}

