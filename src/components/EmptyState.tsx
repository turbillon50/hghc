import type { ReactNode } from "react";
import { Icon } from "./Icon";

interface EmptyStateProps {
  icon: string;
  title: string;
  description: string;
  action?: ReactNode;
}

export function EmptyState({ icon, title, description, action }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-outline-variant/40 px-6 py-16 text-center">
      <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-surface-container-high text-primary">
        <Icon name={icon} size={32} />
      </div>
      <h3 className="font-display text-lg text-on-background">{title}</h3>
      <p className="mt-1 max-w-xs text-sm text-on-surface-variant/70">{description}</p>
      {action ? <div className="mt-6">{action}</div> : null}
    </div>
  );
}
