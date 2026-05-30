import type { Metadata } from "next";
import Link from "next/link";
import { ButtonLink } from "@/components/Button";
import { Icon } from "@/components/Icon";
import {
  getActiveVisitCount,
  recentActivity,
  resident,
  vehicles,
} from "@/lib/mock-data";

export const metadata: Metadata = { title: "Home" };

const activityIcon: Record<string, string> = {
  guest: "person",
  package: "package_2",
  service: "engineering",
};

export default function DashboardPage() {
  const activeVisits = getActiveVisitCount();

  const tiles = [
    { href: "/visits", icon: "group", title: "My Visits", meta: `${activeVisits} active` },
    {
      href: "/profile",
      icon: "directions_car",
      title: "My Vehicles",
      meta: `${vehicles.length} registered`,
    },
    { href: "/notices", icon: "campaign", title: "Notices", meta: "Community" },
    { href: "/profile", icon: "database", title: "My Data", meta: "Update" },
  ];

  return (
    <div className="space-y-stack-md">
      {/* Welcome */}
      <section className="animate-fade-up space-y-2">
        <p className="font-body text-xs font-semibold uppercase tracking-[0.2em] text-on-surface-variant">
          Welcome home
        </p>
        <h1 className="font-display text-2xl font-semibold text-on-background">
          Hello, {resident.name.split(" ")[0]}
        </h1>
        <span className="inline-flex items-center gap-2 rounded-full border border-outline-variant/30 bg-surface-container-highest px-3 py-1">
          <Icon name="location_city" size={14} className="text-primary" />
          <span className="text-xs font-semibold text-on-surface-variant">
            {resident.tower} — {resident.unit}
          </span>
        </span>
      </section>

      {/* Primary CTA */}
      <ButtonLink href="/visits/new" fullWidth size="lg" className="animate-fade-up py-5 text-base">
        <Icon name="add_circle" fill size={22} />
        Create new visit
      </ButtonLink>

      {/* Bento grid */}
      <section className="grid grid-cols-2 gap-4">
        {tiles.map((tile) => (
          <Link
            key={tile.title}
            href={tile.href}
            className="glass-card metalic-glow group flex aspect-square flex-col justify-between rounded-xl p-5 transition-transform active:scale-95"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-surface-container-highest text-primary">
              <Icon name={tile.icon} />
            </span>
            <span>
              <p className="font-display text-lg text-on-background">{tile.title}</p>
              <p className="text-xs font-semibold text-on-surface-variant">{tile.meta}</p>
            </span>
          </Link>
        ))}
      </section>

      {/* Recent activity */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-lg text-on-background">Recent activity</h2>
          <Link
            href="/visits"
            className="text-xs font-semibold uppercase tracking-wider text-primary"
          >
            View all
          </Link>
        </div>
        <div className="space-y-3">
          {recentActivity.map((event, i) => (
            <div
              key={event.id}
              className={`flex items-center rounded-xl border-l-2 bg-surface-container-low p-4 ${
                i === 0 ? "border-primary" : "border-outline"
              }`}
            >
              <span className="mr-4 flex h-10 w-10 items-center justify-center rounded-full bg-surface-container-highest text-on-surface-variant">
                <Icon name={activityIcon[event.kind]} className={i === 0 ? "text-primary" : ""} />
              </span>
              <div className="flex-grow">
                <p className="font-medium text-on-background">{event.name}</p>
                <p className="text-xs text-on-surface-variant">{event.detail}</p>
              </div>
              <span className="rounded bg-surface-container-highest px-2 py-1 text-[11px] font-semibold uppercase tracking-wide text-on-surface-variant">
                {event.kind}
              </span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
