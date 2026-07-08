import Link from "next/link";

type EmptyStateAction = {
  href: string;
  label: string;
  tone?: "primary" | "secondary";
};

export function AdminEmptyState({
  title,
  description,
  actions = [],
}: {
  title: string;
  description: string;
  actions?: EmptyStateAction[];
}) {
  return (
    <div className="light-panel p-8">
      <p className="section-kicker text-slateblue">Empty State</p>
      <h2 className="mt-4 font-display text-3xl text-ink">{title}</h2>
      <p className="mt-4 max-w-2xl text-steel">{description}</p>
      {actions.length > 0 ? (
        <div className="mt-6 flex flex-wrap gap-3">
          {actions.map((action) => (
            <Link
              key={`${action.href}-${action.label}`}
              href={action.href}
              className={
                action.tone === "secondary"
                  ? "rounded-full border border-slate-300 px-4 py-3 text-sm font-semibold text-ink"
                  : "rounded-full bg-ink px-4 py-3 text-sm font-semibold text-white"
              }
            >
              {action.label}
            </Link>
          ))}
        </div>
      ) : null}
    </div>
  );
}
