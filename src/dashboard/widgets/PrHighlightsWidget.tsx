import { Dumbbell } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Button, Card, CardHeader, EmptyState } from "@/design-system/components";

export function PrHighlightsWidget() {
  const navigate = useNavigate();
  return (
    <Card className="widget widget-third">
      <CardHeader eyebrow="Performance" title="PR highlights" />
      <EmptyState
        action={
          <Button
            onClick={() => void navigate("/workouts")}
            size="sm"
            variant="secondary"
          >
            Start training
          </Button>
        }
        description="Verified strength, volume, and rep records will appear after workout logging."
        icon={<Dumbbell />}
        title="No records yet"
      />
    </Card>
  );
}
