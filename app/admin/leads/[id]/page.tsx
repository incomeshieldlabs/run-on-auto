import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AdminBadge } from "@/components/admin/badge";
import { AdminShell } from "@/components/admin/admin-shell";
import { assistantSessionRepository } from "@/lib/assistant/session-repository";
import { companyRepository, opportunityRepository } from "@/lib/operations-hub/repositories";
import { buildMetadata } from "@/lib/seo";
import { leadRepository } from "@/lib/persistence/leads-repository";

export const metadata: Metadata = buildMetadata({
  title: "Lead Detail",
  description: "Development-only lead detail view for RunOnAuto intake submissions.",
  path: "/admin/leads",
});

function DetailBlock({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="light-panel p-8">
      <h2 className="font-display text-3xl text-ink">{title}</h2>
      <div className="mt-5 text-steel">{children}</div>
    </div>
  );
}

export default async function LeadDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const lead = await leadRepository.getLeadById(id);

  if (!lead) {
    notFound();
  }

  const [companies, opportunities] = await Promise.all([
    companyRepository.list(),
    opportunityRepository.list(),
  ]);
  const assistantSessions = await assistantSessionRepository.listByLeadId(lead.id);
  const relatedOpportunity = opportunities.find((item) => item.leadId === lead.id);
  const relatedCompany =
    companies.find((item) => item.profile.sourceLeadId === lead.id) ??
    (relatedOpportunity ? companies.find((item) => item.id === relatedOpportunity.companyId) : undefined);

  return (
    <AdminShell
      title={lead.contact.name}
      description="Lead-level review across intake, score, handoff status, booking context, and related Operations Hub records."
    >
      <div className="light-panel p-8">
        <Link href="/admin/leads" className="text-sm font-semibold text-slateblue hover:text-ink">
          Back to lead review
        </Link>
        <p className="section-kicker mt-6 text-slateblue">Development Only</p>
        <h1 className="mt-4 font-display text-5xl text-ink">{lead.contact.name}</h1>
        <p className="mt-4 text-steel">
          {lead.businessProfile.companyName} • {lead.type} lead • {lead.sourcePage}
        </p>
        <div className="mt-5 flex flex-wrap gap-2">
          <AdminBadge label={`${lead.leadScore.readinessScore} score`} />
          <AdminBadge label={lead.followUpPriority} tone="priority" />
          {relatedCompany ? (
            <Link href={`/admin/companies/${relatedCompany.id}`} className="rounded-full border border-slate-300 px-3 py-1 text-xs font-semibold text-slateblue">
              View Company
            </Link>
          ) : null}
          {relatedOpportunity ? (
            <Link href="/admin/opportunities" className="rounded-full border border-slate-300 px-3 py-1 text-xs font-semibold text-slateblue">
              View Opportunity Pipeline
            </Link>
          ) : null}
        </div>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <DetailBlock title="Contact Details">
          <p>Name: {lead.contact.name}</p>
          <p>Email: {lead.contact.email}</p>
          <p>Phone: {lead.contact.phone ?? "Not provided"}</p>
          <p>Submitted: {new Date(lead.submissionTimestamp).toLocaleString()}</p>
        </DetailBlock>

        <DetailBlock title="Business Profile">
          <p>Business type: {lead.businessProfile.businessType}</p>
          <p>Company: {lead.businessProfile.companyName}</p>
          <p>Team size: {lead.businessProfile.teamSize}</p>
          <p>Monthly lead volume: {lead.businessProfile.monthlyLeadVolume ?? "Not provided"}</p>
          <p>Current tools: {lead.businessProfile.currentTools.join(", ") || "Not provided"}</p>
          <p>CRM/process maturity: {lead.businessProfile.crmProcessMaturity ?? "Not provided"}</p>
          <p>Reporting visibility: {lead.businessProfile.reportingVisibility ?? "Not provided"}</p>
        </DetailBlock>

        <DetailBlock title="Pain Points">
          <p>Biggest manual bottleneck: {lead.automationPainPoints.biggestManualBottleneck}</p>
          <p>Lead response speed: {lead.automationPainPoints.leadResponseSpeed ?? "Not provided"}</p>
          <p>Scheduling process: {lead.automationPainPoints.schedulingProcess ?? "Not provided"}</p>
          <p>Top operational problem: {lead.automationPainPoints.topOperationalProblem ?? "Not provided"}</p>
          <p>Desired outcome: {lead.automationPainPoints.desiredOutcome ?? "Not provided"}</p>
          <p>Notes: {lead.automationPainPoints.notes ?? "Not provided"}</p>
        </DetailBlock>

        <DetailBlock title="Score Breakdown">
          <p>Readiness score: {lead.leadScore.readinessScore}</p>
          <p>Implementation priority: {lead.leadScore.implementationPriority}</p>
          <p>
            Estimated monthly hours saved: {lead.leadScore.estimatedMonthlyHoursSavedRange.low}-
            {lead.leadScore.estimatedMonthlyHoursSavedRange.high}
          </p>
          <p>Follow-up priority: {lead.followUpPriority}</p>
        </DetailBlock>

        <DetailBlock title="Recommended Solutions">
          <div className="flex flex-wrap gap-2">
            {lead.recommendedSolutionSlugs.map((slug) => (
              <span key={slug} className="rounded-full border border-slate-200 px-3 py-2 text-sm text-ink">
                {slug}
              </span>
            ))}
          </div>
        </DetailBlock>

        <DetailBlock title="CRM Handoff Status">
          <p>Provider: {lead.crmHandoffStatus.provider}</p>
          <p>Status: {lead.crmHandoffStatus.status}</p>
          <p>Note: {lead.crmHandoffStatus.note}</p>
        </DetailBlock>

        <DetailBlock title="Notification Status">
          <p>Owner notification provider: {lead.notificationStatus.ownerNotification.provider}</p>
          <p>Owner notification status: {lead.notificationStatus.ownerNotification.status}</p>
          <p>Owner notification note: {lead.notificationStatus.ownerNotification.note}</p>
          <p className="mt-4">Lead confirmation provider: {lead.notificationStatus.leadConfirmation.provider}</p>
          <p>Lead confirmation status: {lead.notificationStatus.leadConfirmation.status}</p>
          <p>Lead confirmation note: {lead.notificationStatus.leadConfirmation.note}</p>
        </DetailBlock>

        <DetailBlock title="Booking Context">
          <p>Provider: {lead.bookingContext.provider}</p>
          <p>Provider name: {lead.bookingContext.providerName}</p>
          <p>CTA: {lead.bookingContext.ctaLabel}</p>
          <p>Booking URL: {lead.bookingContext.bookingUrl}</p>
          <p>Configured: {lead.bookingContext.isConfigured ? "Yes" : "No"}</p>
          <p>Supports prefill: {lead.bookingContext.supportsPrefill ? "Yes" : "No"}</p>
          <p>Supports availability lookup: {lead.bookingContext.supportsAvailabilityLookup ? "Yes" : "No"}</p>
          <p>Supports direct scheduling: {lead.bookingContext.supportsDirectScheduling ? "Yes" : "No"}</p>
          <p>Lead ID: {lead.bookingContext.leadId}</p>
          <p>Session ID: {lead.bookingContext.sessionId ?? "Not provided"}</p>
          <p>Company ID: {lead.bookingContext.companyId ?? "Not provided"}</p>
          <p>Source: {lead.bookingContext.source}</p>
          <p>Provider message: {lead.bookingContext.providerMessage}</p>
        </DetailBlock>

        {"consultantSummary" in lead ? (
          <DetailBlock title="Roadmap">
            <p className="font-semibold text-ink">Immediate Wins</p>
            <ul className="mt-2 list-disc pl-5">
              {lead.consultantSummary.immediateWins.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className="mt-5 font-semibold text-ink">Next Phase</p>
            <ul className="mt-2 list-disc pl-5">
              {lead.consultantSummary.nextPhase.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className="mt-5 font-semibold text-ink">Growth Phase</p>
            <ul className="mt-2 list-disc pl-5">
              {lead.consultantSummary.growthPhase.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className="mt-5">Summary: {lead.consultantSummary.roadmapSummary}</p>
          </DetailBlock>
        ) : null}

        <DetailBlock title="Assistant Sessions">
          {assistantSessions.length ? (
            <div className="space-y-4">
              {assistantSessions.map((session) => (
                <div key={session.id} className="rounded-2xl border border-slate-200 px-4 py-4">
                  <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slateblue">
                    {session.stage.replace(/_/g, " ")}
                  </p>
                  <p className="mt-2">{session.summary ?? "Assistant session captured without a final summary yet."}</p>
                </div>
              ))}
            </div>
          ) : (
            <p>No assistant sessions linked to this lead yet.</p>
          )}
        </DetailBlock>
      </div>

      <div className="light-panel mt-8 p-8">
        <h2 className="font-display text-3xl text-ink">Full Lead Record</h2>
        <pre className="mt-5 overflow-x-auto rounded-2xl bg-slate-950 p-5 text-sm text-slate-100">
          {JSON.stringify(lead, null, 2)}
        </pre>
      </div>
    </AdminShell>
  );
}
