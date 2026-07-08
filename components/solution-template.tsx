import { CtaBanner } from "@/components/cta-banner";
import { FaqList } from "@/components/faq-list";
import { MetricsGrid } from "@/components/metrics-grid";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { SectionShell } from "@/components/section-shell";
import { Timeline } from "@/components/timeline";
import { Solution } from "@/lib/site-content";

export function SolutionTemplate({ solution }: { solution: Solution }) {
  return (
    <>
      <PageHero
        eyebrow="Solutions"
        title={solution.title}
        description={solution.heroDescription}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Solutions", href: "/solutions" },
          { label: solution.shortTitle },
        ]}
      />
      <SectionShell className="bg-mist text-ink">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <SectionHeading
            eyebrow="Business Problem"
            title="Why businesses usually need this engagement."
            description={solution.businessProblem}
            light
          />
          <MetricsGrid items={solution.businessOutcomes} light />
        </div>
      </SectionShell>
      <SectionShell className="bg-mist text-ink">
        <div className="grid gap-8 lg:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="Typical Workflow"
              title="A consulting view of how the process should run."
              description="Each engagement is designed around the real business workflow, not around a single tool feature."
              light
            />
            <div className="mt-8">
              <Timeline items={solution.typicalWorkflow} light />
            </div>
          </div>
          <div>
            <SectionHeading
              eyebrow="Supported Systems"
              title="Designed to fit the tools your team already uses."
              description="RunOnAuto is built around operational integration rather than forcing unnecessary platform replacement."
              light
            />
            <div className="mt-8">
              <MetricsGrid items={solution.supportedSystems} light />
            </div>
          </div>
        </div>
      </SectionShell>
      <SectionShell>
        <div className="grid gap-8 lg:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="Implementation Process"
              title="How RunOnAuto approaches the work."
              description="The model is consulting-led and implementation-minded, with an emphasis on operational clarity before automation is pushed into production."
              veil
            />
            <div className="mt-8">
              <Timeline items={solution.implementationProcess} />
            </div>
          </div>
          <div>
            <SectionHeading
              eyebrow="Expected ROI"
              title="The kind of business value this work is meant to create."
              description="Expected ROI is framed around reduced friction, stronger visibility, and less wasted effort rather than inflated claims."
              veil
            />
            <div className="mt-8">
              <MetricsGrid items={solution.expectedRoi} />
            </div>
          </div>
        </div>
      </SectionShell>
      <SectionShell>
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeading
            eyebrow="FAQ"
            title="Questions businesses ask before moving forward."
            description="Each solution engagement is tailored to your workflow, team capacity, and current systems."
            veil
          />
          <FaqList items={solution.faqs} />
        </div>
      </SectionShell>
      <SectionShell>
        <CtaBanner
          title={solution.ctaTitle}
          description={solution.ctaCopy}
          primaryHref="/contact/ai-consultant"
          secondaryHref="/contact"
        />
      </SectionShell>
    </>
  );
}
