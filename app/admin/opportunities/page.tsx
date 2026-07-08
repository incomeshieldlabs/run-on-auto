import type { Metadata } from "next";
import Link from "next/link";
import { AdminShell } from "@/components/admin/admin-shell";
import { AdminBadge } from "@/components/admin/badge";
import { AdminEmptyState } from "@/components/admin/empty-state";
import { buildMetadata } from "@/lib/seo";
import { companyRepository, contactRepository, opportunityRepository } from "@/lib/operations-hub/repositories";

export const metadata: Metadata = buildMetadata({
  title: "Opportunities",
  description: "Development-only opportunity pipeline inside the Operations Hub.",
  path: "/admin/opportunities",
});

export default async function AdminOpportunitiesPage() {
  const [opportunities, companies, contacts] = await Promise.all([
    opportunityRepository.list(),
    companyRepository.list(),
    contactRepository.list(),
  ]);
  const companyLookup = new Map(companies.map((item) => [item.id, item.name]));
  const contactLookup = new Map(contacts.map((item) => [item.id, item.name]));

  return (
    <AdminShell
      title="Opportunities"
      description="Pipeline stages are modeled centrally so future assistants, CRMs, and automations can coordinate through the Operations Hub instead of directly through vendor tools."
    >
      <div className="grid gap-5">
        {opportunities.map((opportunity) => (
          <div key={opportunity.id} className="light-panel p-8">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <h2 className="font-display text-3xl text-ink">{opportunity.title}</h2>
                <p className="mt-2 text-steel">
                  <Link href={`/admin/companies/${opportunity.companyId}`} className="text-slateblue hover:text-ink">
                    {companyLookup.get(opportunity.companyId) ?? "Unknown company"}
                  </Link>
                </p>
                <p className="text-steel">
                  {opportunity.contactId ? (
                    <Link href={`/admin/contacts/${opportunity.contactId}`} className="text-slateblue hover:text-ink">
                      {contactLookup.get(opportunity.contactId) ?? "Unknown contact"}
                    </Link>
                  ) : "No contact linked"}
                </p>
              </div>
              <div className="flex flex-wrap gap-2 text-right text-steel">
                <AdminBadge label={opportunity.stage} tone="status" />
                <AdminBadge label={`${opportunity.priority} priority`} tone="priority" />
              </div>
            </div>
          </div>
        ))}
        {opportunities.length === 0 ? (
          <AdminEmptyState
            title="No opportunities created yet"
            description="Each new lead should create a linked automation audit opportunity. If this view is empty, seed demo data or verify that intake submissions are reaching the Operations Hub."
            actions={[
              { href: "/contact", label: "Test Contact Intake" },
              { href: "/admin/leads", label: "Review Leads", tone: "secondary" },
            ]}
          />
        ) : null}
      </div>
    </AdminShell>
  );
}
