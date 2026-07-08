import type { Metadata } from "next";
import Link from "next/link";
import { AdminBadge } from "@/components/admin/badge";
import { DemoDataControls } from "@/components/admin/demo-data-controls";
import { AdminEmptyState } from "@/components/admin/empty-state";
import { AdminExportActions } from "@/components/admin/export-actions";
import { AdminShell } from "@/components/admin/admin-shell";
import { DashboardWidget } from "@/components/admin/dashboard-widget";
import { buildMetadata } from "@/lib/seo";
import { getDashboardMetrics } from "@/lib/operations-hub/services";

export const metadata: Metadata = buildMetadata({
  title: "Operations Hub Dashboard",
  description: "Development-only executive dashboard for the RunOnAuto Operations Hub.",
  path: "/admin",
});

export default async function AdminDashboardPage() {
  const metrics = await getDashboardMetrics();

  return (
    <AdminShell
      title="Executive Dashboard"
      description="The Operations Hub is the system of record for leads, companies, contacts, opportunities, tasks, and platform activity across current and future products."
      actions={
        <AdminExportActions
          actions={[
            { href: "/api/admin/export/leads", label: "Export Leads JSON" },
            { href: "/api/admin/export/companies", label: "Export Companies JSON" },
            { href: "/api/admin/export/activity", label: "Export Activity JSON" },
          ]}
        />
      }
    >
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        <DashboardWidget label="Total Leads" value={metrics.totalLeads} />
        <DashboardWidget label="Qualified Leads" value={metrics.qualifiedLeads} />
        <DashboardWidget label="Assessments Completed" value={metrics.assessmentsCompleted} />
        <DashboardWidget label="Active Opportunities" value={metrics.activeOpportunities} />
        <DashboardWidget label="Upcoming Tasks" value={metrics.upcomingTasks} />
        <DashboardWidget label="Companies" value={metrics.companiesCount} detail="System-of-record company entities in the hub." />
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="light-panel p-8">
          <h2 className="font-display text-3xl text-ink">Recent Activity</h2>
          <div className="mt-6 space-y-4">
            {metrics.recentActivity.map((activity) => (
              <div key={activity.id} className="rounded-2xl border border-slate-200 px-4 py-4">
                <p className="text-sm font-semibold text-slateblue">{activity.type}</p>
                <p className="mt-2 text-steel">{activity.message}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <AdminBadge label={new Date(activity.timestamp).toLocaleString()} />
                </div>
              </div>
            ))}
            {metrics.recentActivity.length === 0 ? (
              <AdminEmptyState
                title="No activity recorded yet"
                description="Seed demo data or complete one intake flow to populate the system timeline, dashboard counts, and downstream Operations Hub records."
                actions={[
                  { href: "/contact", label: "Open Contact Form" },
                  { href: "/contact/ai-consultant", label: "Open AI Consultant", tone: "secondary" },
                ]}
              />
            ) : null}
          </div>
        </div>

        <div className="light-panel p-8">
          <h2 className="font-display text-3xl text-ink">Pipeline Overview</h2>
          <div className="mt-6 space-y-4">
            {metrics.pipelineOverview.map((item) => (
              <div key={item.stage} className="flex items-center justify-between rounded-2xl border border-slate-200 px-4 py-4">
                <span className="text-steel">{item.stage}</span>
                <span className="font-semibold text-ink">{item.count}</span>
              </div>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/admin/opportunities" className="rounded-full bg-ink px-4 py-3 text-sm font-semibold text-white">
              Review Opportunities
            </Link>
            <Link href="/admin/tasks" className="rounded-full border border-slate-300 px-4 py-3 text-sm font-semibold text-ink">
              Review Tasks
            </Link>
            <Link href="/admin/assistant-sessions" className="rounded-full border border-slate-300 px-4 py-3 text-sm font-semibold text-ink">
              Review Assistant Sessions
            </Link>
          </div>
        </div>
      </div>
      <div className="mt-8">
        <DemoDataControls />
      </div>
    </AdminShell>
  );
}
