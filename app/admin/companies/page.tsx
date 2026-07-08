import type { Metadata } from "next";
import Link from "next/link";
import { AdminShell } from "@/components/admin/admin-shell";
import { AdminBadge } from "@/components/admin/badge";
import { AdminEmptyState } from "@/components/admin/empty-state";
import { AdminExportActions } from "@/components/admin/export-actions";
import { buildMetadata } from "@/lib/seo";
import { companyRepository } from "@/lib/operations-hub/repositories";

export const metadata: Metadata = buildMetadata({
  title: "Companies",
  description: "Development-only company records inside the Operations Hub.",
  path: "/admin/companies",
});

export default async function AdminCompaniesPage({
  searchParams,
}: {
  searchParams?: Promise<{ q?: string }>;
}) {
  const params = (await searchParams) ?? {};
  const companies = await companyRepository.list();
  const filteredCompanies = companies.filter((company) => {
    const query = params.q?.trim().toLowerCase();
    if (!query) return true;
    return [company.name, company.profile.businessType].join(" ").toLowerCase().includes(query);
  });

  return (
    <AdminShell
      title="Companies"
      description="Each company becomes the organizing center for contacts, opportunities, assessments, consultant sessions, roadmaps, and timeline history."
      actions={
        <AdminExportActions
          actions={[{ href: "/api/admin/export/companies", label: "Export Companies JSON" }]}
        />
      }
    >
      <div className="light-panel mb-6 p-8">
        <form className="grid gap-4 md:grid-cols-[1fr_auto]">
          <input
            name="q"
            defaultValue={params.q ?? ""}
            className="rounded-2xl border border-slate-200 px-4 py-3"
            placeholder="Search company or business type"
          />
          <button className="rounded-full bg-ink px-5 py-3 text-sm font-semibold text-white">Search</button>
        </form>
      </div>
      <div className="grid gap-5">
        {filteredCompanies.map((company) => (
          <Link key={company.id} href={`/admin/companies/${company.id}`} className="light-panel p-8">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <h2 className="font-display text-3xl text-ink">{company.name}</h2>
                <p className="mt-3 text-steel">{company.profile.businessType}</p>
              </div>
              <div className="flex flex-wrap gap-2 text-right text-sm text-steel">
                <AdminBadge label={`${company.contactIds.length} contacts`} />
                <AdminBadge label={`${company.opportunityIds.length} opportunities`} />
                <AdminBadge label={`${company.assessmentIds.length} assessments`} />
              </div>
            </div>
          </Link>
        ))}
        {filteredCompanies.length === 0 ? (
          <AdminEmptyState
            title="No companies match the current search"
            description="Companies are created as lead records enter the Operations Hub. Seed demo data or complete an intake flow to populate this view."
            actions={[
              { href: "/contact", label: "Create a Lead" },
              { href: "/admin", label: "Open Dashboard", tone: "secondary" },
            ]}
          />
        ) : null}
      </div>
    </AdminShell>
  );
}
