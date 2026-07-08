import type { Metadata } from "next";
import Link from "next/link";
import { AdminShell } from "@/components/admin/admin-shell";
import { AdminBadge } from "@/components/admin/badge";
import { AdminEmptyState } from "@/components/admin/empty-state";
import { AdminExportActions } from "@/components/admin/export-actions";
import { buildMetadata } from "@/lib/seo";
import { getTimeline } from "@/lib/operations-hub/services";

export const metadata: Metadata = buildMetadata({
  title: "Activity Timeline",
  description: "Development-only platform-wide activity timeline for the Operations Hub.",
  path: "/admin/activity",
});

export default async function AdminActivityPage({
  searchParams,
}: {
  searchParams?: Promise<{ q?: string }>;
}) {
  const params = (await searchParams) ?? {};
  const timeline = await getTimeline();
  const filteredTimeline = timeline.filter((activity) => {
    const query = params.q?.trim().toLowerCase();
    if (!query) return true;
    return `${activity.type} ${activity.message}`.toLowerCase().includes(query);
  });

  return (
    <AdminShell
      title="Activity Timeline"
      description="This is the shared chronological record that future products like Peekop, RadiusLead, CareerIQ, and future assistants will append to through the same activity service."
      actions={
        <AdminExportActions
          actions={[{ href: "/api/admin/export/activity", label: "Export Activity JSON" }]}
        />
      }
    >
      <div className="light-panel mb-6 p-8">
        <form className="grid gap-4 md:grid-cols-[1fr_auto]">
          <input
            name="q"
            defaultValue={params.q ?? ""}
            className="rounded-2xl border border-slate-200 px-4 py-3"
            placeholder="Search activity type or message"
          />
          <button className="rounded-full bg-ink px-5 py-3 text-sm font-semibold text-white">Search</button>
        </form>
      </div>
      <div className="grid gap-5">
        {filteredTimeline.map((activity) => (
          <div key={activity.id} className="light-panel p-8">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slateblue">
              {activity.type}
            </p>
            <p className="mt-3 text-lg text-ink">{activity.message}</p>
            <div className="mt-3 flex flex-wrap gap-4 text-sm text-steel">
              <AdminBadge label={activity.entityType} />
              <AdminBadge label={new Date(activity.timestamp).toLocaleString()} />
              {activity.companyId ? (
                <Link href={`/admin/companies/${activity.companyId}`} className="text-slateblue hover:text-ink">
                  Company
                </Link>
              ) : null}
            </div>
          </div>
        ))}
        {filteredTimeline.length === 0 ? (
          <AdminEmptyState
            title="No activity matches the current search"
            description="The shared timeline records lead creation, assessments, consultant handoffs, tasks, booking preparation, and future product events. Try a broader search or generate demo activity first."
            actions={[
              { href: "/admin", label: "Open Dashboard" },
              { href: "/contact/assessment", label: "Run Assessment", tone: "secondary" },
            ]}
          />
        ) : null}
      </div>
    </AdminShell>
  );
}
