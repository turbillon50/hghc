import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import { PageHeader } from "@/components/PageHeader";
import { VisitsBoard } from "@/components/VisitsBoard";
import { getVisits } from "@/lib/mock-data";

export const metadata: Metadata = { title: "My Visits" };

export default function VisitsPage() {
  const visits = getVisits();

  return (
    <div>
      <PageHeader eyebrow="Estate management" title="Visitor access control" />
      <VisitsBoard visits={visits} />

      {/* Floating action — mobile */}
      <Link
        href="/visits/new"
        aria-label="New visit"
        className="fixed bottom-24 right-6 z-[60] flex h-14 w-14 items-center justify-center rounded-full gold-gradient text-on-primary shadow-2xl transition-transform active:scale-90 md:hidden"
      >
        <Icon name="add" fill size={28} />
      </Link>
    </div>
  );
}
