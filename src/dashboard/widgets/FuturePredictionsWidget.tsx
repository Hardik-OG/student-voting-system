import { ChartNoAxesCombined, LockKeyhole } from "lucide-react";
import { Card, CardHeader, ProgressBar } from "@/design-system/components";

interface FuturePredictionsWidgetProps {
  readonly baselineProgress: number;
}

export function FuturePredictionsWidget({
  baselineProgress
}: FuturePredictionsWidgetProps) {
  return (
    <Card className="widget widget-third">
      <CardHeader eyebrow="Trajectory" title="Future predictions" />
      <div className="prediction-lock">
        <span><ChartNoAxesCombined /></span>
        <h3>Forecast calibration</h3>
        <p>
          Predictions unlock only after enough consistent observations exist to
          communicate a meaningful confidence range.
        </p>
        <ProgressBar
          label={`${baselineProgress}% of initial forecast baseline complete`}
          value={baselineProgress}
        />
        <small><LockKeyhole /> Baseline {baselineProgress}% complete</small>
      </div>
    </Card>
  );
}

