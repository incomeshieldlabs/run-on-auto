import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Admin Access",
  description: "Temporary admin access page for the RunOnAuto Operations Hub.",
  path: "/admin/access",
});

export default async function AdminAccessPage({
  searchParams,
}: {
  searchParams?: Promise<{ error?: string; next?: string; loggedOut?: string }>;
}) {
  const params = (await searchParams) ?? {};

  return (
    <main className="container-shell py-20 text-ink">
      <div className="light-panel mx-auto max-w-2xl p-10">
        <p className="section-kicker text-slateblue">Admin Access</p>
        <h1 className="mt-4 font-display text-5xl text-ink">Operations Hub Access</h1>
        <p className="mt-5 text-steel">
          This is a temporary access-key gate for development hardening. It must be replaced with real authentication before production deployment.
        </p>
        {params.error ? (
          <div className="mt-6 rounded-2xl border border-red-200 bg-red-50 px-4 py-4 text-sm text-red-700">
            Invalid access key. Please try again.
          </div>
        ) : null}
        {params.loggedOut ? (
          <div className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-4 text-sm text-emerald-700">
            Admin access cookie cleared.
          </div>
        ) : null}
        <form action="/api/admin/access" method="post" className="mt-8 grid gap-5">
          <input type="hidden" name="next" value={params.next ?? "/admin"} />
          <label className="grid gap-2 text-sm font-medium text-ink">
            Access Key
            <input
              type="password"
              name="accessKey"
              className="rounded-2xl border border-slate-200 px-4 py-4 outline-none"
              placeholder="Enter admin access key"
            />
          </label>
          <button className="rounded-full bg-ink px-6 py-4 text-sm font-semibold text-white">
            Continue to Operations Hub
          </button>
        </form>
      </div>
    </main>
  );
}
