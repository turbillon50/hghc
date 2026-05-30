import type { Metadata } from "next";
import { Icon } from "@/components/Icon";
import { PageHeader } from "@/components/PageHeader";
import { StatusBadge } from "@/components/StatusBadge";
import { recentActivity, visits } from "@/lib/mock-data";

export const metadata: Metadata = { title: "Administration" };

export default function AdminPage() {
  const active = visits.filter((v) => v.status === "active").length;
  const pending = visits.filter((v) => v.status === "pending").length;

  const stats = [
    { label: "Active passes", value: active, icon: "key", trend: "+2 today" },
    { label: "Pending approvals", value: pending, icon: "pending_actions", trend: "Review" },
    { label: "Entries today", value: recentActivity.length, icon: "login", trend: "Live" },
    { label: "Units online", value: 128, icon: "apartment", trend: "98%" },
  ];

  return (
    <div className="space-y-stack-md">
      <PageHeader eyebrow="Estate management" title="Administration" />

      {/* Stat grid */}
      <section className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="glass-card metalic-glow rounded-xl p-5">
            <div className="mb-3 flex items-center justify-between">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-surface-container-highest text-primary">
                <Icon name={s.icon} size={20} />
              </span>
              <span className="text-[10px] font-semibold uppercase tracking-wide text-on-surface-variant/50">
                {s.trend}
              </span>
            </div>
            <p className="font-display text-3xl font-semibold text-on-background">{s.value}</p>
            <p className="text-xs text-on-surface-variant/70">{s.label}</p>
          </div>
        ))}
      </section>

      {/* Access log */}
      <section>
        <h2 className="mb-3 font-display text-lg text-on-background">Visitor access log</h2>
        <div className="overflow-hidden rounded-xl border border-outline-variant/20 bg-surface-container-low">
          <div className="hidden grid-cols-12 gap-2 border-b border-outline-variant/20 px-5 py-3 text-[11px] font-semibold uppercase tracking-widest text-on-surface-variant/50 md:grid">
            <span className="col-span-4">Visitor</span>
            <span className="col-span-3">Destination</span>
            <span className="col-span-2">Window</span>
            <span className="col-span-2">Type</span>
            <span className="col-span-1 text-right">Status</span>
          </div>
          {visits.map((v) => (
            <div
              key={v.id}
              className="grid grid-cols-2 items-center gap-2 border-b border-outline-variant/10 px-5 py-4 last:border-0 md:grid-cols-12"
            >
              <span className="col-span-4 font-medium text-on-background">{v.visitorName}</span>
              <span className="col-span-3 text-sm text-on-surface-variant/70">{v.destination}</span>
              <span className="col-span-2 hidden text-sm text-on-surface-variant/70 md:block">
                {v.validFrom}–{v.validUntil}
              </span>
              <span className="col-span-2 hidden text-sm text-on-surface-variant/70 md:block">
                {v.type}
              </span>
              <span className="col-span-1 flex justify-end">
                <StatusBadge status={v.status} />
              </span>
            </div>
          ))}
        </div>
      </section>

      <p className="rounded-xl border border-dashed border-outline-variant/30 px-5 py-4 text-center text-xs text-on-surface-variant/50">
        <Icon name="info" size={16} className="mr-1 align-middle text-primary" />
        Manager tools (bulk approvals, resident directory, billing) connect once Clerk roles and the
        Neon database are configured.
      </p>
    </div>
  );
}
