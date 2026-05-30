import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AccessPass } from "@/components/AccessPass";
import { getVisitById, visits } from "@/lib/mock-data";

export function generateStaticParams() {
  return visits.map((v) => ({ id: v.id }));
}

export function generateMetadata({ params }: { params: { id: string } }): Metadata {
  const visit = getVisitById(params.id);
  return { title: visit ? `Pass · ${visit.visitorName}` : "Access Pass" };
}

export default function PassPage({ params }: { params: { id: string } }) {
  const visit = getVisitById(params.id);
  if (!visit) notFound();

  return (
    <div className="py-stack-md">
      <AccessPass visit={visit} />
    </div>
  );
}
