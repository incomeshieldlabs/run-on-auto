import type { Metadata } from "next";
import { AssistantShell } from "@/components/assistant/assistant-shell";
import { testimonials } from "@/components/site-data";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { SectionShell } from "@/components/section-shell";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "AI Automation Consultant",
  description:
    "Deterministic MVP of RunOnAuto's staged AI Automation Consultant for discovery, readiness scoring, roadmap generation, and booking handoff.",
  path: "/contact/ai-consultant",
});

export default function AiConsultantPage() {
  return (
    <>
      <PageHero
        eyebrow="AI Automation Consultant"
        title="Launch the strongest discovery path first."
        description="Use the AI Consultant to surface repetitive work, slower lead response, dropped follow-ups, CRM friction, and reporting blind spots before you book the audit."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Contact", href: "/contact" },
          { label: "AI Consultant" },
        ]}
      />
      <SectionShell className="bg-mist text-ink">
        <div className="grid gap-8">
          <SectionHeading
            eyebrow="Deterministic MVP"
            title="Purpose-built for automation discovery, not novelty chat."
            description="The assistant asks focused questions, produces a conservative readiness summary, prepares a next-step roadmap, and hands your context into booking or follow-up without losing the thread."
            light
          />
          <AssistantShell />
          <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="light-panel p-8">
              <p className="section-kicker text-slateblue">What The Consultant Prepares</p>
              <h3 className="mt-4 font-display text-3xl text-ink">Product-native proof of the audit path</h3>
              <div className="mt-6 grid gap-4 md:grid-cols-2">
                {["Assistant session summary", "Readiness score preview", "Roadmap recommendation preview", "Operations Hub activity handoff"].map((item) => (
                  <div key={item} className="rounded-[24px] border border-slate-200 bg-slate-50 px-5 py-5">
                    <p className="text-sm font-semibold text-ink">{item}</p>
                    <p className="mt-2 text-sm leading-6 text-steel">
                      The public flow prepares real operational context instead of handing off a vague contact request.
                    </p>
                  </div>
                ))}
              </div>
            </div>
            <div className="technical-panel p-8">
              <p className="section-kicker">Professional Proof</p>
              <h3 className="mt-4 font-display text-3xl text-white">Professional trust, kept conservative.</h3>
              <div className="mt-6 space-y-4">
                {testimonials.map((testimonial) => (
                  <div key={testimonial.name} className="rounded-[24px] border border-white/10 bg-white/[0.04] p-5">
                    <p className="text-sm leading-7 text-slate-200">"{testimonial.quote}"</p>
                    <p className="mt-4 text-sm font-semibold text-white">{testimonial.name}</p>
                    <p className="text-sm text-slate-400">{testimonial.title}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </SectionShell>
    </>
  );
}
