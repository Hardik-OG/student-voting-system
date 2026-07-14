import { ArrowLeft, CheckCircle2, Layers3, LockKeyhole } from "lucide-react";
import { useNavigate } from "react-router-dom";
import type { NavigationItem } from "@/app/navigation/navigation-config";
import { Badge, Button, Card, CardHeader } from "@/design-system/components";

const moduleScopes: Record<string, readonly string[]> = {
  Fitness: ["Training plans", "Workout library", "Readiness context"],
  Workouts: ["Template builder", "Offline execution", "Session history"],
  "Personal Records": ["Verified records", "Estimated strength", "PR timeline"],
  "Body Analytics": ["Measurements", "Trend analysis", "Goal projections"],
  Analytics: ["Metric explorer", "Heatmaps", "Correlation analysis"],
  "AI Coach": ["Permissioned context", "Evidence panels", "Action confirmation"],
  "Future Predictor": ["Confidence ranges", "Scenario builder", "Assumption ledger"]
};

export function ModuleFoundationScreen({
  item
}: {
  readonly item: NavigationItem;
}) {
  const navigate = useNavigate();
  const scope = moduleScopes[item.label] ?? [
    "Offline-first records",
    "Responsive workflow",
    "Analytics integration"
  ];

  return (
    <div className="content-page foundation-page">
      <section className="foundation-hero">
        <span className="foundation-hero-icon"><item.icon /></span>
        <Badge tone="primary">Roadmap Version {item.phase}</Badge>
        <h2>{item.label}</h2>
        <p>
          The platform boundary, route, navigation, theme, and persistence
          contracts are ready. Domain behavior enters development in its
          approved roadmap phase.
        </p>
        <Button
          leadingIcon={<ArrowLeft />}
          onClick={() => void navigate("/")}
          variant="secondary"
        >
          Return to command center
        </Button>
      </section>
      <div className="foundation-grid">
        <Card>
          <CardHeader eyebrow="Approved scope" title="Module capabilities" />
          <div className="scope-list">
            {scope.map((feature) => (
              <span key={feature}><CheckCircle2 /> {feature}</span>
            ))}
          </div>
        </Card>
        <Card>
          <CardHeader eyebrow="Architecture" title="Foundation status" />
          <div className="scope-list">
            <span><CheckCircle2 /> Route and navigation contract</span>
            <span><CheckCircle2 /> Responsive shell integration</span>
            <span><CheckCircle2 /> IndexedDB ownership boundary</span>
            <span><Layers3 /> Domain schema scheduled for Version {item.phase}</span>
            <span><LockKeyhole /> No fabricated personal data</span>
          </div>
        </Card>
      </div>
    </div>
  );
}
