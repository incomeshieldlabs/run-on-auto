import type { Metadata } from "next";
import Link from "next/link";
import { AdminShell } from "@/components/admin/admin-shell";
import { AdminBadge } from "@/components/admin/badge";
import { AdminEmptyState } from "@/components/admin/empty-state";
import { buildMetadata } from "@/lib/seo";
import { companyRepository, contactRepository } from "@/lib/operations-hub/repositories";

export const metadata: Metadata = buildMetadata({
  title: "Contacts",
  description: "Development-only contact records inside the Operations Hub.",
  path: "/admin/contacts",
});

export default async function AdminContactsPage({
  searchParams,
}: {
  searchParams?: Promise<{ q?: string }>;
}) {
  const params = (await searchParams) ?? {};
  const [contacts, companies] = await Promise.all([
    contactRepository.list(),
    companyRepository.list(),
  ]);
  const filteredContacts = contacts.filter((contact) => {
    const query = params.q?.trim().toLowerCase();
    if (!query) return true;
    return [contact.name, contact.email].join(" ").toLowerCase().includes(query);
  });

  const companyLookup = new Map(companies.map((company) => [company.id, company]));

  return (
    <AdminShell
      title="Contacts"
      description="Contacts belong to companies and provide the human relationship layer for opportunities, tasks, assessments, and future assistant activity."
    >
      <div className="light-panel mb-6 p-8">
        <form className="grid gap-4 md:grid-cols-[1fr_auto]">
          <input
            name="q"
            defaultValue={params.q ?? ""}
            className="rounded-2xl border border-slate-200 px-4 py-3"
            placeholder="Search contact name or email"
          />
          <button className="rounded-full bg-ink px-5 py-3 text-sm font-semibold text-white">Search</button>
        </form>
      </div>
      <div className="grid gap-5">
        {filteredContacts.map((contact) => (
          <Link key={contact.id} href={`/admin/contacts/${contact.id}`} className="light-panel p-8">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <h2 className="font-display text-3xl text-ink">{contact.name}</h2>
                <p className="mt-2 text-steel">{contact.email}</p>
              </div>
              <div className="text-right text-steel">
                <p>{companyLookup.get(contact.companyId)?.name ?? "Unknown company"}</p>
                <div className="mt-2">
                  <AdminBadge label={contact.role} />
                </div>
              </div>
            </div>
          </Link>
        ))}
        {filteredContacts.length === 0 ? (
          <AdminEmptyState
            title="No contacts match the current search"
            description="Contacts are generated from intake activity and then linked back to company records for follow-up, opportunities, and assistant context."
            actions={[
              { href: "/contact/ai-consultant", label: "Run AI Consultant" },
              { href: "/contact", label: "Open Contact Form", tone: "secondary" },
            ]}
          />
        ) : null}
      </div>
    </AdminShell>
  );
}
