import type { Metadata } from "next";
import { AssessmentFlow } from "@/components/assessment-flow";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { SectionShell } from "@/components/section-shell";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Automation Readiness Assessment",
  description:
    "Interactive RunOnAuto Automation Readiness Assessment with readiness score, conservative hours-saved range, recommended solutions, implementation priority, and booking handoff.",
  path: "/contact/assessment",
});

export default function AssessmentPage() {
  return (
    <>
      <PageHero
        eyebrow="Automation Readiness Assessment"
        title="Measure automation readiness before the audit call."
        description="Use the assessment as a secondary self-qualification path if you want a fast readiness result before you launch the AI Consultant or book the audit."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Contact", href: "/contact" },
          { label: "Assessment" },
        ]}
      />
      <SectionShell className="bg-mist text-ink">
        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          <SectionHeading
            eyebrow="Assessment UX"
            title="Structured like an advisory deliverable."
            description="Complete the assessment to receive a readiness result, recommended solution paths, and a clear next step. The AI Consultant remains the strongest public discovery path."
            light
          />
          <AssessmentFlow />
        </div>
      </SectionShell>
    </>
  );
}
