import { CtaBanner } from "@/components/cta-banner";
import { MetricsGrid } from "@/components/metrics-grid";
import { PageHero } from "@/components/page-hero";
import { PlaceholderAsset } from "@/components/placeholder-asset";
import { SectionHeading } from "@/components/section-heading";
import { SectionShell } from "@/components/section-shell";
import { Timeline } from "@/components/timeline";
import { CaseStudy } from "@/lib/site-content";

export function CaseStudyTemplate({ study }: { study: CaseStudy }) {
  return (
    <>
      <PageHero
        eyebrow="Case Studies"
        title={study.title}
        description={study.clientOverview}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Case Studies", href: "/case-studies" },
          { label: study.title },
        ]}
      />
      <SectionShell className="bg-mist text-ink">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <SectionHeading
              eyebrow="Challenge"
              title="The operational issue that needed to be addressed."
              description={study.challenge}
              light
            />
            <div className="mt-8">
              <MetricsGrid items={study.metricPlaceholders} light />
            </div>
          </div>
          <PlaceholderAsset
            filename={study.screenshotFilename}
            label={`${study.title} Screenshot Placeholder`}
            tone="light"
          />
        </div>
      </SectionShell>
      <SectionShell className="bg-mist text-ink">
        <div className="grid gap-6 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Discovery" title="What surfaced during discovery." light />
            <div className="mt-8">
              <Timeline items={study.discovery} light />
            </div>
          </div>
          <div>
            <SectionHeading eyebrow="Automation Strategy" title="The strategic automation direction." light />
            <div className="mt-8">
              <Timeline items={study.automationStrategy} light />
            </div>
          </div>
        </div>
      </SectionShell>
      <SectionShell>
        <div className="grid gap-6 lg:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="Implementation"
              title="How the work was translated into execution."
              description="This template is designed to support future real case study details without resorting to inflated claims or invented metrics."
              veil
            />
            <div className="mt-8">
              <Timeline items={study.implementation} />
            </div>
          </div>
          <div>
            <SectionHeading eyebrow="Business Outcomes" title="Placeholder business outcome framing." veil />
            <div className="mt-8">
              <MetricsGrid items={study.businessOutcomes} />
            </div>
          </div>
        </div>
      </SectionShell>
      <SectionShell>
        <div className="grid gap-6 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Technologies Used" title="Systems involved in the solution." veil />
            <div className="mt-8">
              <MetricsGrid items={study.technologiesUsed} />
            </div>
          </div>
          <div>
            <SectionHeading eyebrow="Lessons Learned" title="Implementation observations worth carrying forward." veil />
            <div className="mt-8">
              <Timeline items={study.lessonsLearned} />
            </div>
          </div>
        </div>
      </SectionShell>
      <SectionShell>
        <CtaBanner
          title="Use this case study structure as a preview of how RunOnAuto works."
          description="When you request a free automation audit, the goal is to uncover the operational challenge, define the system strategy, and identify the first implementation priorities."
          primaryHref="/contact"
          secondaryHref="/solutions"
        />
      </SectionShell>
    </>
  );
}
