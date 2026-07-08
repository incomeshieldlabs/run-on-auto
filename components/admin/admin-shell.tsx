import Link from "next/link";
import { getAdminAccessState } from "@/lib/admin-access";

const adminLinks = [
  { href: "/admin/access", label: "Access" },
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/leads", label: "Leads" },
  { href: "/admin/companies", label: "Companies" },
  { href: "/admin/contacts", label: "Contacts" },
  { href: "/admin/opportunities", label: "Opportunities" },
  { href: "/admin/tasks", label: "Tasks" },
  { href: "/admin/activity", label: "Activity" },
  { href: "/admin/assistant-sessions", label: "Assistant" },
];

export async function AdminShell({
  title,
  description,
  children,
  actions,
}: {
  title: string;
  description: string;
  children: React.ReactNode;
  actions?: React.ReactNode;
}) {
  const access = await getAdminAccessState();

  return (
    <main className="container-shell py-16 text-ink">
      <div className="light-panel p-8">
        <p className="section-kicker text-slateblue">Operations Hub</p>
        <h1 className="mt-4 font-display text-5xl text-ink">{title}</h1>
        <p className="mt-5 max-w-3xl text-steel">{description}</p>
        <div className="mt-6 flex flex-wrap gap-3">
          {adminLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slateblue hover:border-slateblue hover:text-ink"
            >
              {link.label}
            </Link>
          ))}
        </div>
        <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-4 text-sm text-amber-900">
          {access.warning}
          <div className="mt-2">Authentication and authorization must be added before real deployment.</div>
        </div>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          {actions}
          {access.enabled && access.authenticated ? (
            <form action="/api/admin/logout" method="post">
              <button className="rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold text-ink">
                Logout
              </button>
            </form>
          ) : null}
        </div>
      </div>
      <div className="mt-8">{children}</div>
    </main>
  );
}
