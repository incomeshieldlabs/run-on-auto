import { Breadcrumbs } from "@/components/breadcrumbs";

export function PageHero({
  eyebrow,
  title,
  description,
  breadcrumbs,
}: {
  eyebrow: string;
  title: string;
  description: string;
  breadcrumbs?: { label: string; href?: string }[];
}) {
  return (
    <section className="container-shell py-20 md:py-24">
      <div className="glass-panel overflow-hidden p-10 md:p-14">
        {breadcrumbs ? <Breadcrumbs items={breadcrumbs} /> : null}
        <p className="section-kicker">{eyebrow}</p>
        <h1 className="mt-5 max-w-4xl font-display text-5xl leading-tight text-white md:text-7xl">
          {title}
        </h1>
        <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-200">{description}</p>
      </div>
    </section>
  );
}
