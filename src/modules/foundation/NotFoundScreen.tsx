import { ArrowLeft, SearchX } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/design-system/components";

export function NotFoundScreen() {
  const navigate = useNavigate();
  return (
    <div className="not-found">
      <span><SearchX /></span>
      <p className="eyebrow">404 · Route unavailable</p>
      <h2>This destination is outside the current system map.</h2>
      <p>Return to the command center or use search to find a module.</p>
      <Button leadingIcon={<ArrowLeft />} onClick={() => void navigate("/")}>
        Return home
      </Button>
    </div>
  );
}
