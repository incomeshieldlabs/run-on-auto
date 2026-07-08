import { CtaBanner } from "@/components/cta-banner";
import { ListPanel } from "@/components/list-panel";
import { PageHero } from "@/components/page-hero";
import { PlaceholderAsset } from "@/components/placeholder-asset";
import { SectionHeading } from "@/components/section-heading";
import { SectionShell } from "@/components/section-shell";
import { Industry } from "@/lib/site-content";

export function IndustryTemplate({ industry }: { industry: Industry }) {
  return (
    <>
      <PageHero
        eyebrow="Industries"
        title={industry.title}
        description={industry.summary}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Industries", href: "/industries" },
          { label: industry.title },
        ]}
      />
      <SectionShell className="bg-mist text-ink">
        <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
          <div>
            <SectionHeading
              eyebrow="Operational Reality"
              title="What usually creates friction in this industry."
              description="RunOnAuto frames industry automation around operational constraints, repeatable workflow pain, and the cost of slow execution."
              light
            />
            <div className="mt-8">
              <ListPanel title="Common Operational Problems" items={industry.commonOperationalProblems} />
            </div>
          </div>
          <PlaceholderAsset
            filename={industry.imageFilename}
            label={industry.title}
            tone="light"
          />
        </div>
      </SectionShell>
      <SectionShell className="bg-mist text-ink">
        <div className="grid gap-6 lg:grid-cols-2">
          <ListPanel title="Where Businesses Lose Time" items={industry.whereTimeIsLost} />
          <ListPanel title="What Can Be Automated" items={industry.whatCanBeAutomated} />
          <ListPanel title="Recommended Workflows" items={industry.recommendedWorkflows} />
          <ListPanel title="Expected Business Outcomes" items={industry.expectedOutcomes} />
        </div>
      </SectionShell>
      <SectionShell>
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeading
            eyebrow="Example Automation Roadmap"
            title="How a premium engagement could progress."
            description="This roadmap is intentionally structured like a consulting plan rather than a software feature list."
            veil
          />
          <div className="space-y-4">
            {industry.roadmap.map((item, index) => (
              <div key={item} className="glass-panel grid grid-cols-[56px_1fr] gap-4 p-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-sm font-semibold text-cyan">
                  {index + 1}
                </div>
                <p className="text-slate-300">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </SectionShell>
      <SectionShell>
        <CtaBanner
          title={industry.ctaTitle}
          description={industry.ctaCopy}
          primaryHref="/contact/ai-consultant"
          secondaryHref="/contact"
        />
      </SectionShell>
    </>
  );
}
