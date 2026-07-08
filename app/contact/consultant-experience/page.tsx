import type { Metadata } from "next";
import Link from "next/link";
import { ConsultantIntakeFlow } from "@/components/consultant-intake-flow";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { SectionShell } from "@/components/section-shell";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Consultant Experience Internal Preview",
  description:
    "Internal preview route for the older guided RunOnAuto consultant intake experience.",
  path: "/contact/consultant-experience",
});

export default function ConsultantExperiencePage() {
  return (
    <>
      <PageHero
        eyebrow="Internal Preview"
        title="This route now exists mainly for internal demos."
        description="The primary public path is now the AI Automation Consultant. This older guided intake preview remains available as a reference and demo surface."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Contact", href: "/contact" },
          { label: "Consultant Experience" },
        ]}
      />
      <SectionShell className="bg-mist text-ink">
        <div className="grid gap-8 lg:grid-cols-[0.82fr_1.18fr]">
          <div className="space-y-6">
            <SectionHeading
              eyebrow="Journey Design"
              title="Designed around business discovery, not chatbot novelty."
              description="This flow still demonstrates the structured intake concept, but the live public experience should start with the AI Consultant."
              light
            />
            <div className="light-panel p-8">
              <h2 className="font-display text-3xl text-ink">Recommended public path</h2>
              <p className="mt-4 text-steel">Use the AI Consultant first, then book the audit or use the contact form if you prefer a direct handoff.</p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <Link href="/contact/ai-consultant" className="rounded-full bg-ink px-5 py-3 text-center text-sm font-semibold text-white">
                  Launch AI Consultant
                </Link>
                <Link href="/contact" className="rounded-full border border-slate-300 px-5 py-3 text-center text-sm font-semibold text-ink">
                  Book Free Automation Audit
                </Link>
              </div>
            </div>
          </div>
          <ConsultantIntakeFlow />
        </div>
      </SectionShell>
    </>
  );
}
