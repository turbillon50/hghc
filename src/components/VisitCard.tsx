import Link from "next/link";
import type { Visit } from "@/lib/types";
import { Icon } from "./Icon";
import { StatusBadge } from "./StatusBadge";

export function VisitCard({ visit }: { visit: Visit }) {
  const dimmed = visit.status === "expired" || visit.status === "revoked";

  return (
    <div
      className={`glass-card metalic-edge group relative overflow-hidden rounded-xl p-5 ${
        visit.status === "active" ? "gold-glow" : ""
      } ${dimmed ? "opacity-70" : ""}`}
    >
      <div className="mb-4 flex items-start justify-between">
        <div className="flex flex-col">
          <span className="mb-1 text-[10px] font-semibold uppercase tracking-tight text-on-surface-variant/50">
            {visit.type}
          </span>
          <h3 className="font-display text-lg text-on-background">{visit.visitorName}</h3>
        </div>
        <StatusBadge status={visit.status} />
      </div>

      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-on-surface-variant/70">
        <span className="flex items-center gap-1.5 text-xs font-medium">
          <Icon name="schedule" size={18} />
          Valid until {visit.validUntil}
        </span>
        {visit.gate && (
          <span className="flex items-center gap-1.5 text-xs font-medium">
            <Icon name="meeting_room" size={18} />
            {visit.gate}
          </span>
        )}
        {visit.plate && (
          <span className="flex items-center gap-1.5 text-xs font-medium">
            <Icon name="directions_car" size={18} />
            {visit.plate}
          </span>
        )}
      </div>

      <div className="mt-4 flex gap-2">
        {visit.status === "active" || visit.status === "pending" ? (
          <button className="flex-1 rounded bg-surface-container-highest/50 py-2 text-xs font-semibold text-on-surface transition-colors hover:bg-surface-container-highest">
            {visit.status === "pending" ? "Cancel request" : "Revoke"}
          </button>
        ) : (
          <button className="flex-1 rounded border border-outline-variant/40 py-2 text-xs font-semibold text-on-surface-variant transition-colors hover:bg-surface-container-high">
            Re-issue
          </button>
        )}
        <Link
          href={`/pass/${visit.id}`}
          aria-label="View QR pass"
          className="rounded border border-primary/20 bg-primary/10 px-3 py-2 text-primary transition-colors hover:bg-primary/20"
        >
          <Icon name="qr_code_2" />
        </Link>
      </div>
    </div>
  );
}
