import type { Metadata } from "next";
import { CtaBanner } from "@/components/cta-banner";
import { MetricsGrid } from "@/components/metrics-grid";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { SectionShell } from "@/components/section-shell";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "About",
  description:
    "RunOnAuto is positioned as a premium AI automation and business systems consultancy grounded in enterprise systems, Microsoft 365, cloud infrastructure, and operational excellence.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title="A credibility-driven consultancy for businesses that need stronger systems."
        description="RunOnAuto is positioned around enterprise systems thinking, automation architecture, and operational excellence rather than influencer-style AI hype."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "About" },
        ]}
      />
      <SectionShell className="bg-mist text-ink">
        <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <SectionHeading
            eyebrow="Positioning"
            title="The founder is positioned as a technology consultant, not an AI influencer."
            description="The RunOnAuto story is about building dependable operating systems for growing businesses: connecting tools, improving workflow discipline, and using AI where it creates practical leverage."
            light
          />
          <MetricsGrid
            items={[
              "Enterprise systems experience",
              "Microsoft 365 automation",
              "Cloud infrastructure thinking",
              "Automation architecture",
              "Business systems design",
              "Operational excellence",
              "AI automation strategy",
              "Implementation discipline",
            ]}
            light
          />
        </div>
      </SectionShell>
      <SectionShell>
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="light-panel p-8">
            <h2 className="font-display text-3xl text-ink">Why This Matters</h2>
            <p className="mt-4 text-steel">
              Businesses do not need more disconnected tools or vague AI promises. They need systems that reduce drag, improve response time, strengthen visibility, and hold up under growth.
            </p>
          </div>
          <div className="light-panel p-8">
            <h2 className="font-display text-3xl text-ink">How RunOnAuto Works</h2>
            <p className="mt-4 text-steel">
              Diagnose operational drag, design the workflow, connect the systems, implement the automation, and make the result practical for real teams to use.
            </p>
          </div>
        </div>
      </SectionShell>
      <SectionShell>
        <CtaBanner
          title="Start with a credibility-first automation audit."
          description="The first step is not a hard sell. It is a structured review of your current workflow, system gaps, and the most valuable automation priorities."
          primaryHref="/contact"
          secondaryHref="/solutions"
        />
      </SectionShell>
    </>
  );
}
