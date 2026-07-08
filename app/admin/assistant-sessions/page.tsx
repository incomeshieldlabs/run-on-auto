import type { Metadata } from "next";
import Link from "next/link";
import { AdminEmptyState } from "@/components/admin/empty-state";
import { AdminShell } from "@/components/admin/admin-shell";
import { buildMetadata } from "@/lib/seo";
import { assistantSessionRepository } from "@/lib/assistant/session-repository";

export const metadata: Metadata = buildMetadata({
  title: "Assistant Sessions",
  description: "Development-only review of AI Automation Consultant sessions.",
  path: "/admin/assistant-sessions",
});

export default async function AdminAssistantSessionsPage() {
  const sessions = await assistantSessionRepository.list();

  return (
    <AdminShell
      title="Assistant Sessions"
      description="Deterministic AI Automation Consultant session history, including stage, linked lead/company context, and final session summaries."
    >
      <div className="grid gap-5">
        {sessions.map((session) => (
          <div key={session.id} className="light-panel p-8">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="section-kicker text-slateblue">{session.stage.replace(/_/g, " ")}</p>
                <h2 className="mt-3 font-display text-3xl text-ink">
                  {session.collectedData.companyName ?? "Unnamed company"}
                </h2>
                <p className="mt-3 text-steel">{session.summary ?? "No summary recorded yet."}</p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-steel">
                {session.status} | {new Date(session.updatedAt).toLocaleString()}
              </div>
            </div>
            <div className="mt-5 flex flex-wrap gap-3 text-sm">
              {session.leadId ? (
                <Link href={`/admin/leads/${session.leadId}`} className="text-slateblue hover:text-ink">
                  View Lead
                </Link>
              ) : null}
              {session.companyId ? (
                <Link href={`/admin/companies/${session.companyId}`} className="text-slateblue hover:text-ink">
                  View Company
                </Link>
              ) : null}
            </div>
          </div>
        ))}
        {sessions.length === 0 ? (
          <AdminEmptyState
            title="No assistant sessions recorded yet"
            description="Assistant session summaries appear here after a visitor completes enough of the staged consultant flow to generate structured output or a handoff."
            actions={[
              { href: "/contact/ai-consultant", label: "Open AI Consultant" },
              { href: "/admin/activity", label: "Review Activity", tone: "secondary" },
            ]}
          />
        ) : null}
      </div>
    </AdminShell>
  );
}
