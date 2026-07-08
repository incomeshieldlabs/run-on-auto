import type { Metadata } from "next";
import Link from "next/link";
import { AdminShell } from "@/components/admin/admin-shell";
import { AdminBadge } from "@/components/admin/badge";
import { AdminEmptyState } from "@/components/admin/empty-state";
import { buildMetadata } from "@/lib/seo";
import { companyRepository, contactRepository, taskRepository } from "@/lib/operations-hub/repositories";

export const metadata: Metadata = buildMetadata({
  title: "Tasks",
  description: "Development-only task management view inside the Operations Hub.",
  path: "/admin/tasks",
});

export default async function AdminTasksPage() {
  const [tasks, companies, contacts] = await Promise.all([taskRepository.list(), companyRepository.list(), contactRepository.list()]);
  const companyLookup = new Map(companies.map((item) => [item.id, item.name]));
  const contactLookup = new Map(contacts.map((item) => [item.id, item.name]));

  return (
    <AdminShell
      title="Tasks"
      description="Tasks represent operational next steps across follow-up, calls, meetings, proposals, implementation, and internal work."
    >
      <div className="grid gap-5">
        {tasks.map((task) => (
          <div key={task.id} className="light-panel p-8">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <h2 className="font-display text-3xl text-ink">{task.title}</h2>
                <p className="mt-2 text-steel">{task.type}</p>
                <p className="text-steel">
                  {task.companyId ? (
                    <Link href={`/admin/companies/${task.companyId}`} className="text-slateblue hover:text-ink">
                      {companyLookup.get(task.companyId) ?? "Unknown company"}
                    </Link>
                  ) : "No company linked"}
                </p>
                <p className="text-steel">
                  {task.contactId ? (
                    <Link href={`/admin/contacts/${task.contactId}`} className="text-slateblue hover:text-ink">
                      {contactLookup.get(task.contactId) ?? "Unknown contact"}
                    </Link>
                  ) : "No contact linked"}
                </p>
              </div>
              <div className="flex flex-wrap gap-2 text-right text-steel">
                <AdminBadge label={task.status} tone="status" />
                <AdminBadge label={task.dueLabel} />
              </div>
            </div>
          </div>
        ))}
        {tasks.length === 0 ? (
          <AdminEmptyState
            title="No tasks created yet"
            description="Follow-up and assistant handoff tasks should appear here automatically. If not, seed demo data or complete an intake flow that reaches booking readiness."
            actions={[
              { href: "/contact/ai-consultant", label: "Run AI Consultant" },
              { href: "/admin/activity", label: "Review Activity", tone: "secondary" },
            ]}
          />
        ) : null}
      </div>
    </AdminShell>
  );
}
