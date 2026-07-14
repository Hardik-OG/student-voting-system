import { Flame, Gauge, Scale, Zap } from "lucide-react";
import type { UserProfile, WeightRecord } from "@/platform/database/entities";
import { ProgressBar } from "@/design-system/components";

interface KpiStripProps {
  readonly profile?: UserProfile;
  readonly latestWeight: WeightRecord | undefined;
  readonly disciplineScore: number;
  readonly currentStreak: number;
}

export function KpiStrip({
  profile,
  latestWeight,
  disciplineScore,
  currentStreak
}: KpiStripProps) {
  const unit = profile?.unitSystem === "imperial" ? "lb" : "kg";
  const weight = latestWeight
    ? profile?.unitSystem === "imperial"
      ? latestWeight.valueKg * 2.2046226218
      : latestWeight.valueKg
    : null;
  const xpProgress = profile
    ? Math.round((profile.currentXp / profile.nextLevelXp) * 100)
    : 0;

  return (
    <section aria-label="Daily metrics" className="kpi-strip">
      <article className="kpi-card">
        <span className="kpi-icon kpi-cyan"><Scale /></span>
        <span className="kpi-copy">
          <small>Current weight</small>
          <strong>{weight ? weight.toFixed(1) : "Not logged"}</strong>
          <span>{weight ? unit : "Add your baseline"}</span>
        </span>
      </article>
      <article className="kpi-card">
        <span className="kpi-icon kpi-amber"><Flame /></span>
        <span className="kpi-copy">
          <small>Current streak</small>
          <strong>{currentStreak}</strong>
          <span>{currentStreak === 1 ? "active day" : "active days"}</span>
        </span>
      </article>
      <article className="kpi-card">
        <span className="kpi-icon kpi-emerald"><Gauge /></span>
        <span className="kpi-copy">
          <small>Discipline score</small>
          <strong>{disciplineScore}</strong>
          <ProgressBar
            label={`Discipline score ${disciplineScore} out of 100`}
            tone="success"
            value={disciplineScore}
          />
        </span>
      </article>
      <article className="kpi-card">
        <span className="kpi-icon kpi-violet"><Zap /></span>
        <span className="kpi-copy">
          <small>XP level</small>
          <strong>Level {profile?.level ?? 1}</strong>
          <ProgressBar
            label={`${xpProgress}% progress to the next level`}
            value={xpProgress}
          />
        </span>
      </article>
    </section>
  );
}
