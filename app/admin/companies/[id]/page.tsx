import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AdminShell } from "@/components/admin/admin-shell";
import { assistantSessionRepository } from "@/lib/assistant/session-repository";
import { buildMetadata } from "@/lib/seo";
import { getCompanySummary } from "@/lib/operations-hub/services";

export const metadata: Metadata = buildMetadata({
  title: "Company Detail",
  description: "Development-only company detail page inside the Operations Hub.",
  path: "/admin/companies",
});

export default async function CompanyDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const summary = await getCompanySummary(id);
  const assistantSessions = await assistantSessionRepository.listByCompanyId(id);

  if (!summary) notFound();

  return (
    <AdminShell
      title={summary.company.name}
      description="Company-level view across profile, contacts, opportunities, assessments, consultant sessions, roadmaps, and timeline activity."
    >
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="light-panel p-8">
          <h2 className="font-display text-3xl text-ink">Profile</h2>
          <div className="mt-5 space-y-2 text-steel">
            <p>Business type: {summary.company.profile.businessType}</p>
            <p>Team size: {summary.company.profile.teamSize ?? "Not recorded"}</p>
            <p>Monthly lead volume: {summary.company.profile.monthlyLeadVolume ?? "Not recorded"}</p>
            <p>Tools: {summary.company.profile.currentTools.join(", ") || "Not recorded"}</p>
          </div>
        </div>
        <div className="light-panel p-8">
          <h2 className="font-display text-3xl text-ink">Automation Roadmaps</h2>
          <div className="mt-5 space-y-4">
            {summary.roadmaps.map((roadmap) => (
              <div key={roadmap.id} className="rounded-2xl border border-slate-200 px-4 py-4">
                <p className="font-semibold text-ink">{roadmap.summary}</p>
                <p className="mt-2 text-sm text-steel">{roadmap.recommendedSolutions.join(", ")}</p>
              </div>
            ))}
            {summary.roadmaps.length === 0 ? <p className="text-steel">No roadmaps recorded yet.</p> : null}
          </div>
        </div>
        <div className="light-panel p-8">
          <h2 className="font-display text-3xl text-ink">Contacts</h2>
          <div className="mt-5 space-y-4">
            {summary.contacts.map((contact) => (
              <Link key={contact.id} href={`/admin/contacts/${contact.id}`} className="block rounded-2xl border border-slate-200 px-4 py-4">
                <p className="font-semibold text-ink">{contact.name}</p>
                <p className="text-steel">{contact.email}</p>
              </Link>
            ))}
          </div>
        </div>
        <div className="light-panel p-8">
          <h2 className="font-display text-3xl text-ink">Opportunities</h2>
          <div className="mt-5 space-y-4">
            {summary.opportunities.map((opportunity) => (
              <div key={opportunity.id} className="rounded-2xl border border-slate-200 px-4 py-4">
                <p className="font-semibold text-ink">{opportunity.title}</p>
                <p className="text-steel">{opportunity.stage}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="light-panel mt-6 p-8">
        <h2 className="font-display text-3xl text-ink">Assistant Sessions</h2>
        <div className="mt-5 space-y-4">
          {assistantSessions.map((session) => (
            <div key={session.id} className="rounded-2xl border border-slate-200 px-4 py-4">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slateblue">
                {session.stage.replace(/_/g, " ")}
              </p>
              <p className="mt-2 text-steel">{session.summary ?? "Assistant session recorded without a final summary yet."}</p>
              {session.leadId ? (
                <Link href={`/admin/leads/${session.leadId}`} className="mt-3 inline-block text-sm font-semibold text-slateblue hover:text-ink">
                  View linked lead
                </Link>
              ) : null}
            </div>
          ))}
          {assistantSessions.length === 0 ? <p className="text-steel">No assistant sessions linked yet.</p> : null}
        </div>
      </div>

      <div className="light-panel mt-6 p-8">
        <h2 className="font-display text-3xl text-ink">Activity Timeline</h2>
        <div className="mt-5 space-y-4">
          {summary.activities.map((activity) => (
            <div key={activity.id} className="rounded-2xl border border-slate-200 px-4 py-4">
              <p className="text-sm font-semibold text-slateblue">{activity.type}</p>
              <p className="mt-2 text-steel">{activity.message}</p>
              <p className="mt-2 text-xs text-steel">{new Date(activity.timestamp).toLocaleString()}</p>
            </div>
          ))}
        </div>
      </div>
    </AdminShell>
  );
}
