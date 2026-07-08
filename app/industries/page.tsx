import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { PlaceholderAsset } from "@/components/placeholder-asset";
import { SectionHeading } from "@/components/section-heading";
import { SectionShell } from "@/components/section-shell";
import { buildMetadata } from "@/lib/seo";
import { industryPages } from "@/lib/site-content";

export const metadata: Metadata = buildMetadata({
  title: "Industries",
  description:
    "Industry-specific AI automation and business systems guidance for financial advisors, mortgage brokers, insurance agencies, medical practices, law firms, contractors, real estate, and professional services.",
  path: "/industries",
});

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Industries"
        title="Industry-specific automation strategy for businesses with real operational nuance."
        description="RunOnAuto tailors automation strategy to the workflows, response expectations, handoff risks, and reporting needs of each industry."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Industries" },
        ]}
      />
      <SectionShell className="bg-mist text-ink">
        <SectionHeading
          eyebrow="Industry Pages"
          title="Tailored landing pages designed around how each business model actually operates."
          description="These pages are written to reflect operational pressure, workflow complexity, and the types of automation that create measurable business value."
          light
        />
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {industryPages.map((industry) => (
            <Link key={industry.slug} href={`/industries/${industry.slug}`} className="space-y-4">
              <PlaceholderAsset
                label={industry.title}
                filename={industry.imageFilename}
                tone="light"
              />
              <div className="px-2">
                <h2 className="font-display text-2xl text-ink">{industry.title}</h2>
                <p className="mt-2 text-steel">{industry.summary}</p>
              </div>
            </Link>
          ))}
        </div>
      </SectionShell>
    </>
  );
}
