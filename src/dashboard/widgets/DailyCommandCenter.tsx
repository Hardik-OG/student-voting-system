import { ArrowUpRight, CalendarDays, Cloud } from "lucide-react";
import { useNavigate } from "react-router-dom";
import type { DailyTask, UserProfile } from "@/platform/database/entities";
import { Button, ProgressBar } from "@/design-system/components";
import { formatLongDate } from "@/shared/lib/date";

interface DailyCommandCenterProps {
  readonly profile?: UserProfile;
  readonly tasks: readonly DailyTask[];
}

export function DailyCommandCenter({
  profile,
  tasks
}: DailyCommandCenterProps) {
  const navigate = useNavigate();
  const completed = tasks.filter((task) => task.completedAt).length;
  const percentage = tasks.length
    ? Math.round((completed / tasks.length) * 100)
    : 0;

  return (
    <section className="daily-command">
      <div className="command-glow command-glow-one" />
      <div className="command-glow command-glow-two" />
      <div className="daily-command-copy">
        <span className="daily-date">
          <CalendarDays />
          {formatLongDate(new Date())}
        </span>
        <h2>
          Build the day, <span>{profile?.displayName ?? "Ascendant"}.</span>
        </h2>
        <p>
          Establish your baseline, complete today’s essentials, and let the
          system turn consistent evidence into useful guidance.
        </p>
        <div className="daily-command-actions">
          <Button
            leadingIcon={<ArrowUpRight />}
            onClick={() => void navigate("/workouts")}
            size="lg"
          >
            Start today’s work
          </Button>
          <Button
            onClick={() => void navigate("/profile")}
            size="lg"
            variant="ghost"
          >
            Complete profile
          </Button>
        </div>
      </div>

      <div className="daily-score-panel">
        <div className="daily-score-ring">
          <span>{percentage}</span>
          <small>%</small>
        </div>
        <div>
          <span className="status-line">
            <Cloud /> Saved locally
          </span>
          <strong>{completed} of {tasks.length} essentials complete</strong>
          <ProgressBar
            label={`${percentage}% of today's tasks completed`}
            value={percentage}
          />
          <small>Your daily score updates as verified activity is logged.</small>
        </div>
      </div>
    </section>
  );
}
