import type { Metadata } from "next";
import Link from "next/link";
import { CtaBanner } from "@/components/cta-banner";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { SectionShell } from "@/components/section-shell";
import { buildMetadata } from "@/lib/seo";
import { caseStudies } from "@/lib/site-content";

export const metadata: Metadata = buildMetadata({
  title: "Case Studies",
  description:
    "Editorial-style case study templates for AI automation consulting engagements across lead response, onboarding, and reporting modernization.",
  path: "/case-studies",
});

export default function CaseStudiesPage() {
  return (
    <>
      <PageHero
        eyebrow="Case Studies"
        title="Proof, process, and business outcomes."
        description="RunOnAuto case studies are structured to show challenge, discovery, strategy, implementation, and outcomes without relying on inflated claims."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Case Studies" },
        ]}
      />
      <SectionShell className="bg-mist text-ink">
        <SectionHeading
          eyebrow="Case Study Library"
          title="Reusable templates prepared for future client stories."
          description="Each case study page includes screenshot placeholders, metric placeholders, technologies used, lessons learned, and a structured consulting narrative."
          light
        />
        <div className="grid gap-5">
          {caseStudies.map((study) => (
            <Link
              key={study.slug}
              href={`/case-studies/${study.slug}`}
              className="light-panel grid gap-5 p-8 md:grid-cols-[0.6fr_1.4fr]"
            >
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slateblue">
                Placeholder Case Study
              </p>
              <div>
                <h2 className="font-display text-3xl text-ink">{study.title}</h2>
                <p className="mt-4 text-steel">{study.challenge}</p>
              </div>
            </Link>
          ))}
        </div>
      </SectionShell>
      <SectionShell>
        <CtaBanner
          title="Use the case study structure as a preview of the consulting process."
          description="The same disciplined approach applies in a free automation audit: identify the bottleneck, map the workflow, define the system strategy, and recommend the right next move."
          primaryHref="/contact"
          secondaryHref="/solutions"
        />
      </SectionShell>
    </>
  );
}
