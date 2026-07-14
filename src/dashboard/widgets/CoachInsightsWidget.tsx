import { ArrowRight, BrainCircuit, DatabaseZap } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Badge, Button, Card, CardHeader } from "@/design-system/components";

interface CoachInsightsWidgetProps {
  readonly baselineComplete: boolean;
}

export function CoachInsightsWidget({
  baselineComplete
}: CoachInsightsWidgetProps) {
  const navigate = useNavigate();

  return (
    <Card className="widget widget-coach" tone="intelligence">
      <CardHeader
        action={<Badge tone="primary">Local insight</Badge>}
        eyebrow="Intelligence"
        title="Coach insight"
      />
      <div className="coach-orb"><BrainCircuit /></div>
      <h3>
        {baselineComplete
          ? "Your baseline is taking shape."
          : "Good decisions need a reliable baseline."}
      </h3>
      <p>
        {baselineComplete
          ? "Keep logging consistently. The coach will use verified trends, not isolated entries."
          : "Complete your profile and first measurements before personalized coaching is enabled."}
      </p>
      <div className="evidence-row">
        <DatabaseZap />
        <span>
          <strong>Evidence policy</strong>
          <small>Only approved local records inform future guidance.</small>
        </span>
      </div>
      <Button
        leadingIcon={<ArrowRight />}
        onClick={() =>
          void navigate(baselineComplete ? "/coach" : "/profile")
        }
        variant="secondary"
      >
        {baselineComplete ? "Open AI Coach" : "Complete baseline"}
      </Button>
    </Card>
  );
}
