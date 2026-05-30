import type { Metadata } from "next";
import { NewVisitForm } from "@/components/NewVisitForm";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = { title: "New Access Pass" };

export default function NewVisitPage() {
  return (
    <div>
      <PageHeader eyebrow="Create secure visitor credentials" title="New access pass" />
      <NewVisitForm />
    </div>
  );
}
