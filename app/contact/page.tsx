import type { Metadata } from "next";
import Link from "next/link";
import { ContactForm } from "@/components/contact-form";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { SectionShell } from "@/components/section-shell";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Contact",
  description:
    "Request a free automation audit with RunOnAuto and learn what happens after submission, how the consultation process works, and what deliverables to expect.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Request your free automation audit."
        description="RunOnAuto uses the first conversation to understand operational bottlenecks, system gaps, response issues, and where automation can create the clearest business value."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Contact" },
        ]}
      />
      <SectionShell className="bg-mist text-ink">
        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="space-y-6">
            <SectionHeading
              eyebrow="What Happens Next"
              title="A lower-friction way to start a serious consulting conversation."
              description="The goal of the audit is to help you see where repetitive work, slow response time, disconnected systems, and reporting blind spots are costing the business the most."
              light
            />
            <div className="light-panel p-8">
              <h2 className="font-display text-3xl text-ink">What to expect</h2>
              <div className="mt-5 space-y-4 text-steel">
                <p>Response time: usually within one business day if you submit the form without booking immediately.</p>
                <p>Consultation process: workflow review, lead-response review, CRM handoff review, and automation opportunity analysis.</p>
                <p>Expected deliverables: readiness summary, priority opportunities, recommended first automation, and next-step roadmap direction.</p>
              </div>
            </div>
            <div className="light-panel p-8">
              <h2 className="font-display text-3xl text-ink">Start with the strongest discovery path</h2>
              <p className="mt-4 text-steel">
                Launch the AI Consultant first if you want a structured conversation that surfaces repetitive work, dropped follow-ups, CRM friction, and reporting gaps before you book.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <Link href="/contact/ai-consultant" className="rounded-full bg-ink px-5 py-3 text-center text-sm font-semibold text-white">
                  Launch AI Consultant
                </Link>
                <Link href="/contact/assessment" className="rounded-full border border-slate-300 px-5 py-3 text-center text-sm font-semibold text-ink">
                  Run Assessment
                </Link>
              </div>
              <p className="mt-4 text-sm text-steel">The older consultant preview route is still available as an internal demo surface, but the live public path is the AI Consultant.</p>
            </div>
          </div>
          <ContactForm />
        </div>
      </SectionShell>
    </>
  );
}
