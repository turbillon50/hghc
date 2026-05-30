import { clsx } from "@/lib/cn";
import type { VisitStatus } from "@/lib/types";

const map: Record<VisitStatus, { label: string; className: string }> = {
  active: { label: "Active", className: "bg-primary/10 border-primary/20 text-primary" },
  pending: {
    label: "Pending",
    className: "bg-surface-variant border-outline-variant/30 text-on-surface-variant",
  },
  expired: {
    label: "Expired",
    className: "bg-surface-container-high border-outline-variant/30 text-on-surface-variant/70",
  },
  revoked: { label: "Revoked", className: "bg-error-container/20 border-error/30 text-error" },
};

export function StatusBadge({ status }: { status: VisitStatus }) {
  const { label, className } = map[status];
  return (
    <span
      className={clsx(
        "rounded border px-2 py-1 text-[10px] font-bold uppercase tracking-wider",
        className,
      )}
    >
      {label}
    </span>
  );
}
