import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/shared/lib/cn";

type CardTone = "standard" | "elevated" | "intelligence" | "warning";

interface CardProps extends HTMLAttributes<HTMLElement> {
  readonly tone?: CardTone;
  readonly interactive?: boolean;
}

export function Card({
  className,
  tone = "standard",
  interactive = false,
  ...props
}: CardProps) {
  return (
    <section
      className={cn(
        "card",
        `card-${tone}`,
        interactive && "card-interactive",
        className
      )}
      {...props}
    />
  );
}

interface CardHeaderProps {
  readonly title: string;
  readonly eyebrow?: string;
  readonly description?: string;
  readonly action?: ReactNode;
}

export function CardHeader({
  title,
  eyebrow,
  description,
  action
}: CardHeaderProps) {
  return (
    <header className="card-header">
      <div className="min-w-0">
        {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
        <h2 className="card-title">{title}</h2>
        {description ? <p className="card-description">{description}</p> : null}
      </div>
      {action ? <div className="card-header-action">{action}</div> : null}
    </header>
  );
}

