import type { Metadata } from "next";
import Link from "next/link";
import { appEnv } from "@/lib/env";
import { AdminBadge } from "@/components/admin/badge";
import { AdminEmptyState } from "@/components/admin/empty-state";
import { AdminExportActions } from "@/components/admin/export-actions";
import { AdminShell } from "@/components/admin/admin-shell";
import { buildMetadata } from "@/lib/seo";
import { AnyLead } from "@/lib/intake-types";
import { leadRepository } from "@/lib/persistence/leads-repository";

export const metadata: Metadata = buildMetadata({
  title: "Admin Leads",
  description:
    "Development-only internal lead review page for RunOnAuto intake submissions.",
  path: "/admin/leads",
});

function filterLeads(
  leads: AnyLead[],
  filters: { type?: string; priority?: string; source?: string },
) {
  return leads.filter((lead) => {
    if (filters.type && lead.type !== filters.type) return false;
    if (filters.priority && lead.followUpPriority !== filters.priority) return false;
    if (filters.source && lead.sourcePage !== filters.source) return false;
    return true;
  });
}

export default async function AdminLeadsPage({
  searchParams,
}: {
  searchParams?: Promise<{ type?: string; priority?: string; source?: string; q?: string }>;
}) {
  const params = (await searchParams) ?? {};
  const leads = await leadRepository.listLeads();
  const filteredLeads = filterLeads(leads, params).filter((lead) => {
    const query = params.q?.trim().toLowerCase();
    if (!query) return true;
    return [lead.contact.name, lead.contact.email, lead.businessProfile.companyName]
      .join(" ")
      .toLowerCase()
      .includes(query);
  });

  return (
    <AdminShell
      title="Lead Review Console"
      description="Review intake records before they become downstream CRM, booking, task, and company operations decisions."
      actions={
        <>
          <AdminExportActions
            actions={[
              { href: "/api/admin/export/leads", label: "Export JSON" },
              { href: "/api/admin/export/leads-csv", label: "Export CSV" },
            ]}
          />
          <span className="rounded-full border border-amber-200 bg-amber-50 px-4 py-2 text-sm font-semibold text-amber-900">
            Admin dev mode: {appEnv.adminDevMode ? "enabled" : "disabled"}
          </span>
        </>
      }
    >
      <div className="light-panel mt-8 p-8">
        <h2 className="font-display text-3xl text-ink">Filters</h2>
        <form className="mt-6 grid gap-4 md:grid-cols-4">
          <select name="type" defaultValue={params.type ?? ""} className="rounded-2xl border border-slate-200 px-4 py-3">
            <option value="">All lead types</option>
            <option value="contact">Contact</option>
            <option value="assessment">Assessment</option>
            <option value="consultant">Consultant</option>
          </select>
          <select name="priority" defaultValue={params.priority ?? ""} className="rounded-2xl border border-slate-200 px-4 py-3">
            <option value="">All priorities</option>
            <option value="low">Low</option>
            <option value="normal">Normal</option>
            <option value="high">High</option>
            <option value="urgent">Urgent</option>
          </select>
          <select name="source" defaultValue={params.source ?? ""} className="rounded-2xl border border-slate-200 px-4 py-3">
            <option value="">All source pages</option>
            <option value="/contact">/contact</option>
            <option value="/contact/assessment">/contact/assessment</option>
            <option value="/contact/ai-consultant">/contact/ai-consultant</option>
            <option value="/contact/consultant-experience">/contact/consultant-experience</option>
          </select>
          <input
            name="q"
            defaultValue={params.q ?? ""}
            className="rounded-2xl border border-slate-200 px-4 py-3"
            placeholder="Search name, email, company"
          />
          <button className="rounded-full bg-ink px-5 py-3 text-sm font-semibold text-white">
            Apply Filters
          </button>
        </form>
      </div>

      <div className="light-panel mt-8 overflow-hidden p-0">
        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50">
              <tr className="text-slateblue">
                <th className="px-4 py-4">Lead Type</th>
                <th className="px-4 py-4">Name</th>
                <th className="px-4 py-4">Business</th>
                <th className="px-4 py-4">Email</th>
                <th className="px-4 py-4">Score</th>
                <th className="px-4 py-4">Priority</th>
                <th className="px-4 py-4">Recommended Solutions</th>
                <th className="px-4 py-4">Source Page</th>
                <th className="px-4 py-4">Timestamp</th>
              </tr>
            </thead>
            <tbody>
              {filteredLeads.map((lead) => (
                <tr key={lead.id} className="border-b border-slate-100 align-top">
                  <td className="px-4 py-4 capitalize">
                    <Link href={`/admin/leads/${lead.id}`} className="font-semibold text-slateblue hover:text-ink">
                      {lead.type}
                    </Link>
                  </td>
                  <td className="px-4 py-4">{lead.contact.name}</td>
                  <td className="px-4 py-4">{lead.businessProfile.companyName}</td>
                  <td className="px-4 py-4">{lead.contact.email}</td>
                  <td className="px-4 py-4">{lead.leadScore.readinessScore}</td>
                  <td className="px-4 py-4 capitalize">
                    <AdminBadge label={lead.followUpPriority} tone="priority" />
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex max-w-xs flex-wrap gap-2">
                      {lead.recommendedSolutionSlugs.map((slug) => (
                        <span key={slug} className="rounded-full border border-slate-200 px-2 py-1 text-xs text-steel">
                          {slug}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="px-4 py-4">{lead.sourcePage}</td>
                  <td className="px-4 py-4">{new Date(lead.submissionTimestamp).toLocaleString()}</td>
                </tr>
              ))}
              {filteredLeads.length === 0 ? (
                <tr>
                  <td colSpan={9} className="px-4 py-8 text-center text-steel">
                    <AdminEmptyState
                      title="No leads match the current filters"
                      description="Try clearing the filters, seed demo data, or run one of the public intake flows to create a lead record for review."
                      actions={[
                        { href: "/contact", label: "Open Contact Form" },
                        { href: "/contact/assessment", label: "Open Assessment", tone: "secondary" },
                      ]}
                    />
                  </td>
                </tr>
              ) : null}
            </tbody>
          </table>
        </div>
      </div>
    </AdminShell>
  );
}
