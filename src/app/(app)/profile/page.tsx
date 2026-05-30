import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import { PageHeader } from "@/components/PageHeader";
import { resident, vehicles } from "@/lib/mock-data";

export const metadata: Metadata = { title: "Profile" };

export default function ProfilePage() {
  return (
    <div className="space-y-stack-md">
      <PageHeader eyebrow="Account" title="My profile" />

      {/* Identity card */}
      <section className="glass-card metalic-glow flex items-center gap-4 rounded-xl p-6">
        <span className="h-16 w-16 overflow-hidden rounded-full border border-primary/30">
          <Image
            src={resident.avatar}
            alt={resident.name}
            width={64}
            height={64}
            className="h-full w-full object-cover"
          />
        </span>
        <div className="min-w-0">
          <h2 className="font-display text-xl text-on-background">{resident.name}</h2>
          <p className="text-sm text-on-surface-variant/70">
            {resident.tower} — {resident.unit}
          </p>
          <span className="mt-1 inline-block rounded bg-primary/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-primary">
            {resident.role}
          </span>
        </div>
      </section>

      {/* Personal data */}
      <Section title="My data" icon="database">
        <Row icon="mail" label="Email" value={resident.email} />
        <Row icon="call" label="Phone" value={resident.phone} />
        <Row icon="apartment" label="Residence" value={`${resident.tower} — ${resident.unit}`} />
      </Section>

      {/* Vehicles */}
      <Section title="My vehicles" icon="directions_car">
        {vehicles.map((v) => (
          <Row
            key={v.id}
            icon={v.type === "motorcycle" ? "two_wheeler" : "directions_car"}
            label={`${v.label} · ${v.color}`}
            value={v.plate}
          />
        ))}
      </Section>

      {/* Settings */}
      <Section title="Preferences" icon="tune">
        <LinkRow icon="notifications" label="Notifications" href="/notices" />
        <LinkRow icon="shield_person" label="Administration" href="/admin" />
        <LinkRow icon="logout" label="Sign out" href="/" tint="text-error" />
      </Section>
    </div>
  );
}

function Section({
  title,
  icon,
  children,
}: {
  title: string;
  icon: string;
  children: React.ReactNode;
}) {
  return (
    <section>
      <h3 className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-on-surface-variant/70">
        <Icon name={icon} size={16} className="text-primary" />
        {title}
      </h3>
      <div className="divide-y divide-outline-variant/15 overflow-hidden rounded-xl border border-outline-variant/20 bg-surface-container-low">
        {children}
      </div>
    </section>
  );
}

function Row({ icon, label, value }: { icon: string; label: string; value: string }) {
  return (
    <div className="flex items-center gap-3 px-4 py-4">
      <Icon name={icon} size={20} className="text-on-surface-variant/60" />
      <span className="flex-1 text-sm text-on-surface-variant/70">{label}</span>
      <span className="text-sm font-medium text-on-background">{value}</span>
    </div>
  );
}

function LinkRow({
  icon,
  label,
  href,
  tint,
}: {
  icon: string;
  label: string;
  href: string;
  tint?: string;
}) {
  return (
    <Link href={href} className="flex items-center gap-3 px-4 py-4 transition-colors hover:bg-surface-container">
      <Icon name={icon} size={20} className={tint ?? "text-on-surface-variant/60"} />
      <span className={`flex-1 text-sm font-medium ${tint ?? "text-on-background"}`}>{label}</span>
      <Icon name="chevron_right" size={20} className="text-on-surface-variant/40" />
    </Link>
  );
}
