"use client";

import { useState } from "react";
import type { Visit } from "@/lib/types";
import { clsx } from "@/lib/cn";
import { EmptyState } from "./EmptyState";
import { ButtonLink } from "./Button";
import { Icon } from "./Icon";
import { VisitCard } from "./VisitCard";

type Tab = "active" | "history" | "all";

const tabs: { id: Tab; label: string }[] = [
  { id: "active", label: "Active" },
  { id: "history", label: "History" },
  { id: "all", label: "All" },
];

export function VisitsBoard({ visits }: { visits: Visit[] }) {
  const [tab, setTab] = useState<Tab>("active");

  const filtered = visits.filter((v) => {
    if (tab === "all") return true;
    if (tab === "active") return v.status === "active" || v.status === "pending";
    return v.status === "expired" || v.status === "revoked";
  });

  return (
    <div>
      <div className="mb-stack-md flex items-center border-b border-outline-variant/20">
        {tabs.map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={clsx(
              "relative flex-1 py-4 text-center text-xs font-semibold uppercase tracking-wide transition-colors",
              tab === t.id ? "text-primary" : "text-on-surface-variant/60 hover:text-on-surface",
            )}
          >
            {t.label}
            {tab === t.id && (
              <span className="absolute bottom-0 left-0 h-0.5 w-full bg-primary shadow-[0_-2px_10px_rgb(var(--primary))]" />
            )}
          </button>
        ))}
      </div>

      {filtered.length > 0 ? (
        <div className="grid gap-gutter sm:grid-cols-2">
          {filtered.map((visit) => (
            <VisitCard key={visit.id} visit={visit} />
          ))}
        </div>
      ) : (
        <EmptyState
          icon="group_off"
          title="No visits here yet"
          description="When you issue or receive a pass in this category, it will appear here."
          action={
            <ButtonLink href="/visits/new">
              <Icon name="add" size={20} />
              Create a visit
            </ButtonLink>
          }
        />
      )}
    </div>
  );
}
