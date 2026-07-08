import type { Metadata } from "next";
import Link from "next/link";
import { CtaBanner } from "@/components/cta-banner";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { SectionShell } from "@/components/section-shell";
import { buildMetadata } from "@/lib/seo";
import { solutionPages } from "@/lib/site-content";

export const metadata: Metadata = buildMetadata({
  title: "Solutions",
  description:
    "Consulting-led AI automation solutions for lead capture, follow-up, CRM operations, reporting, Microsoft 365, and workflow execution.",
  path: "/solutions",
});

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        eyebrow="Solutions"
        title="Consulting engagements built around business outcomes."
        description="RunOnAuto approaches solutions as operating-system improvements for growing businesses, not as one-size-fits-all software packages."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Solutions" },
        ]}
      />
      <SectionShell className="bg-mist text-ink">
        <SectionHeading
          eyebrow="Solution Library"
          title="Explore the areas where RunOnAuto helps businesses automate with more discipline."
          description="Each solution page is structured like a consulting engagement: business problem, workflow design, supported systems, implementation path, ROI framing, and next-step CTA."
          light
        />
        <div className="grid gap-5 md:grid-cols-2">
          {solutionPages.map((solution) => (
            <Link key={solution.slug} href={`/solutions/${solution.slug}`} className="light-panel p-8 hover:border-slateblue">
              <h2 className="font-display text-3xl text-ink">{solution.title}</h2>
              <p className="mt-4 text-steel">{solution.summary}</p>
              <p className="mt-6 text-sm font-semibold uppercase tracking-[0.2em] text-slateblue">
                View Solution
              </p>
            </Link>
          ))}
        </div>
      </SectionShell>
      <SectionShell>
        <CtaBanner
          title="Not sure which solution should come first?"
          description="The free automation audit is designed to identify the workflow gaps, system disconnects, and highest-value priorities before implementation begins."
          primaryHref="/contact"
          secondaryHref="/contact/assessment"
        />
      </SectionShell>
    </>
  );
}
