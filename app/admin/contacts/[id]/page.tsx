import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AdminShell } from "@/components/admin/admin-shell";
import { buildMetadata } from "@/lib/seo";
import {
  companyRepository,
  contactRepository,
  opportunityRepository,
  taskRepository,
} from "@/lib/operations-hub/repositories";
import { getTimeline } from "@/lib/operations-hub/services";

export const metadata: Metadata = buildMetadata({
  title: "Contact Detail",
  description: "Development-only contact detail page inside the Operations Hub.",
  path: "/admin/contacts",
});

export default async function ContactDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const contact = await contactRepository.getById(id);
  if (!contact) notFound();

  const [company, opportunities, tasks, timeline] = await Promise.all([
    companyRepository.getById(contact.companyId),
    opportunityRepository.list(),
    taskRepository.list(),
    getTimeline(),
  ]);

  return (
    <AdminShell
      title={contact.name}
      description="Contact-level view across company relationship, linked opportunities, tasks, and timeline activity."
    >
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="light-panel p-8">
          <h2 className="font-display text-3xl text-ink">Contact Profile</h2>
          <div className="mt-5 space-y-2 text-steel">
            <p>Email: {contact.email}</p>
            <p>Role: {contact.role}</p>
            <p>Company: {company?.name ?? "Unknown company"}</p>
          </div>
        </div>
        <div className="light-panel p-8">
          <h2 className="font-display text-3xl text-ink">Linked Opportunities</h2>
          <div className="mt-5 space-y-4">
            {opportunities
              .filter((opportunity) => opportunity.contactId === contact.id)
              .map((opportunity) => (
                <div key={opportunity.id} className="rounded-2xl border border-slate-200 px-4 py-4">
                  <p className="font-semibold text-ink">{opportunity.title}</p>
                  <p className="text-steel">{opportunity.stage}</p>
                </div>
              ))}
          </div>
        </div>
      </div>
      <div className="grid gap-6 lg:grid-cols-2 mt-6">
        <div className="light-panel p-8">
          <h2 className="font-display text-3xl text-ink">Tasks</h2>
          <div className="mt-5 space-y-4">
            {tasks
              .filter((task) => task.contactId === contact.id)
              .map((task) => (
                <div key={task.id} className="rounded-2xl border border-slate-200 px-4 py-4">
                  <p className="font-semibold text-ink">{task.title}</p>
                  <p className="text-steel">{task.type} • {task.status}</p>
                </div>
              ))}
          </div>
        </div>
        <div className="light-panel p-8">
          <h2 className="font-display text-3xl text-ink">Timeline</h2>
          <div className="mt-5 space-y-4">
            {timeline
              .filter((activity) => activity.contactId === contact.id)
              .map((activity) => (
                <div key={activity.id} className="rounded-2xl border border-slate-200 px-4 py-4">
                  <p className="text-sm font-semibold text-slateblue">{activity.type}</p>
                  <p className="mt-2 text-steel">{activity.message}</p>
                </div>
              ))}
          </div>
        </div>
      </div>
    </AdminShell>
  );
}
