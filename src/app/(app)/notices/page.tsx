import type { Metadata } from "next";
import { Icon } from "@/components/Icon";
import { PageHeader } from "@/components/PageHeader";
import { notices } from "@/lib/mock-data";
import type { Notice } from "@/lib/types";

export const metadata: Metadata = { title: "Notices" };

const categoryStyle: Record<Notice["category"], { icon: string; tint: string }> = {
  Security: { icon: "shield", tint: "text-primary" },
  Maintenance: { icon: "construction", tint: "text-on-surface-variant" },
  Community: { icon: "diversity_3", tint: "text-primary" },
  Billing: { icon: "receipt_long", tint: "text-on-surface-variant" },
};

export default function NoticesPage() {
  const pinned = notices.filter((n) => n.pinned);
  const rest = notices.filter((n) => !n.pinned);

  return (
    <div>
      <PageHeader eyebrow="Community" title="Notices & announcements" />

      {pinned.length > 0 && (
        <div className="mb-stack-md space-y-3">
          {pinned.map((n) => (
            <NoticeCard key={n.id} notice={n} pinned />
          ))}
        </div>
      )}

      <div className="space-y-3">
        {rest.map((n) => (
          <NoticeCard key={n.id} notice={n} />
        ))}
      </div>
    </div>
  );
}

function NoticeCard({ notice, pinned }: { notice: Notice; pinned?: boolean }) {
  const style = categoryStyle[notice.category];
  return (
    <article
      className={`glass-card rounded-xl p-5 ${pinned ? "metalic-edge gold-glow" : ""}`}
    >
      <div className="mb-2 flex items-center justify-between">
        <span className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-widest text-on-surface-variant/70">
          <Icon name={style.icon} size={16} className={style.tint} />
          {notice.category}
        </span>
        <span className="flex items-center gap-1 text-[11px] text-on-surface-variant/50">
          {pinned && <Icon name="push_pin" size={14} className="text-primary" />}
          {notice.date}
        </span>
      </div>
      <h3 className="font-display text-lg text-on-background">{notice.title}</h3>
      <p className="mt-1 text-sm leading-relaxed text-on-surface-variant/80">{notice.body}</p>
    </article>
  );
}
