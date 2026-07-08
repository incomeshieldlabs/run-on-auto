import Link from "next/link";

export function CtaBanner({
  title,
  description,
  primaryHref = "/contact/ai-consultant",
  primaryLabel = "Launch AI Consultant",
  secondaryHref = "/contact",
  secondaryLabel = "Book Free Automation Audit",
}: {
  title: string;
  description: string;
  primaryHref?: string;
  primaryLabel?: string;
  secondaryHref?: string;
  secondaryLabel?: string;
}) {
  return (
    <div className="glass-panel p-10">
      <h2 className="section-title">{title}</h2>
      <p className="mt-5 section-copy">{description}</p>
      <div className="mt-8 flex flex-col gap-4 sm:flex-row">
        <Link
          href={primaryHref}
          className="rounded-full bg-cyan px-7 py-4 text-center text-sm font-semibold text-ink hover:bg-white"
        >
          {primaryLabel}
        </Link>
        <Link
          href={secondaryHref}
          className="rounded-full border border-white/15 px-7 py-4 text-center text-sm font-semibold text-white hover:border-white/40 hover:bg-white/5"
        >
          {secondaryLabel}
        </Link>
      </div>
    </div>
  );
}
