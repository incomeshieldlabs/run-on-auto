export function AuditDeliverablesPreview({
  title = "Audit Deliverables Preview",
  description = "What RunOnAuto prepares from your intake before the audit conversation.",
}: {
  title?: string;
  description?: string;
}) {
  const items = [
    "Workflow review",
    "Automation readiness summary",
    "Priority opportunities",
    "Recommended first automation",
    "Next-step roadmap",
  ];

  return (
    <div className="rounded-[24px] border border-slate-200 bg-slate-50 p-5">
      <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slateblue">{title}</p>
      <p className="mt-3 text-sm leading-6 text-steel">{description}</p>
      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        {items.map((item) => (
          <div key={item} className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-ink">
            {item}
          </div>
        ))}
      </div>
    </div>
  );
}
