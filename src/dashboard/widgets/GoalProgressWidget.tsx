import { Flag, Plus } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Button, Card, CardHeader, EmptyState } from "@/design-system/components";

export function GoalProgressWidget() {
  const navigate = useNavigate();
  return (
    <Card className="widget widget-third">
      <CardHeader eyebrow="Direction" title="Goal progress" />
      <EmptyState
        action={
          <Button
            leadingIcon={<Plus />}
            onClick={() => void navigate("/goals")}
            size="sm"
            variant="secondary"
          >
            Create first goal
          </Button>
        }
        description="Define an outcome and the system will track pace, milestones, and evidence."
        icon={<Flag />}
        title="Choose your destination"
      />
    </Card>
  );
}
