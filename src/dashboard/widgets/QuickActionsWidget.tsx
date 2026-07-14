import { BrainCircuit, CheckCircle2, Dumbbell, Scale } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Card, CardHeader } from "@/design-system/components";
import { useAppStore } from "@/platform/state/app-store";

const actions = [
  { id: "workout", label: "Start workout", icon: Dumbbell, path: "/workouts" },
  { id: "weight", label: "Log weight", icon: Scale, path: null },
  { id: "habit", label: "Complete habit", icon: CheckCircle2, path: "/habits" },
  { id: "coach", label: "Ask coach", icon: BrainCircuit, path: "/coach" }
] as const;

export function QuickActionsWidget() {
  const navigate = useNavigate();
  const setWeightLogOpen = useAppStore((state) => state.setWeightLogOpen);

  return (
    <Card className="widget widget-actions">
      <CardHeader eyebrow="Capture" title="Quick actions" />
      <div className="quick-action-grid">
        {actions.map((action) => (
          <button
            key={action.id}
            onClick={() => {
              if (action.path) {
                void navigate(action.path);
              } else {
                setWeightLogOpen(true);
              }
            }}
            type="button"
          >
            <action.icon />
            <span>{action.label}</span>
          </button>
        ))}
      </div>
    </Card>
  );
}
