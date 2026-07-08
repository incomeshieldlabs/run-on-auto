import Link from "next/link";
import { PlaceholderAsset } from "@/components/placeholder-asset";
import { SectionHeading } from "@/components/section-heading";
import { SectionShell } from "@/components/section-shell";
import { faqs, industries, techStack, testimonials } from "@/components/site-data";

const automationFlow = [
  {
    title: "Lead Captured",
    detail: "Web form, referral, inbox, or ad response enters one automation queue.",
    status: "Live intake",
  },
  {
    title: "AI Qualifies",
    detail: "The consultant and assessment engine collect context before human review.",
    status: "Structured discovery",
  },
  {
    title: "CRM Updated",
    detail: "Lead, company, opportunity, and activity records stay synchronized.",
    status: "System of record",
  },
  {
    title: "Booking Handoff",
    detail: "Provider-aware booking context is prepared for the next audit conversation.",
    status: "Provider ready",
  },
  {
    title: "Follow-up Task",
    detail: "The Operations Hub creates the next action instead of leaving it to memory.",
    status: "Task automation",
  },
  {
    title: "Dashboard Updated",
    detail: "Pipeline, activity, and readiness data become visible immediately.",
    status: "Executive visibility",
  },
] as const;

const systemCards = [
  {
    title: "AI Consultant",
    href: "/contact/ai-consultant",
    status: "Live MVP",
    description: "Runs staged automation discovery so the conversation feels consultative, not generic.",
    bullets: ["Business profile", "Current systems", "Readiness scoring"],
  },
  {
    title: "Assessment Engine",
    href: "/contact/assessment",
    status: "Live MVP",
    description: "Turns readiness questions into a conservative score, hours-saved range, and next-step handoff.",
    bullets: ["Scoring logic", "Priority output", "Recommended solutions"],
  },
  {
    title: "Operations Hub",
    href: "/admin/access",
    status: "System of record",
    description: "Owns companies, contacts, leads, opportunities, tasks, and activity instead of scattering context.",
    bullets: ["Unified records", "Timeline events", "Future product hooks"],
  },
  {
    title: "Booking Layer",
    href: "/contact",
    status: "Hybrid provider",
    description: "Calendly works now, Outlook and Google are planned, and the handoff stays provider-aware.",
    bullets: ["Safe prefill", "Provider switching", "Context preservation"],
  },
  {
    title: "Roadmap Generator",
    href: "/contact/ai-consultant",
    status: "Guided output",
    description: "Produces immediate wins, next phase, growth phase, and implementation direction from intake context.",
    bullets: ["Roadmap summary", "Solution slugs", "Audit agenda"],
  },
  {
    title: "Activity Timeline",
    href: "/admin/access",
    status: "Event-driven",
    description: "Every lead, assessment, session, task, and handoff becomes a visible operational event.",
    bullets: ["Lead created", "Assessment completed", "Booking context generated"],
  },
] as const;

const systemSignals = [
  { label: "Lead Response", value: "< 15 min target", tone: "good" },
  { label: "CRM Handoff", value: "Structured", tone: "good" },
  { label: "Booking", value: "Provider-aware", tone: "good" },
  { label: "Reporting", value: "Live metrics", tone: "neutral" },
  { label: "Follow-up Task", value: "Auto-created", tone: "good" },
  { label: "Activity Timeline", value: "Recorded", tone: "good" },
] as const;

const dashboardMetrics = [
  { label: "Total Leads", value: "126" },
  { label: "Qualified", value: "42" },
  { label: "Open Tasks", value: "17" },
  { label: "Pipeline Health", value: "Stable" },
] as const;

const activityItems = [
  "Lead created from AI Consultant for NorthPeak Legal",
  "Assessment completed for Glorious Destiny Advisory",
  "Booking handoff prepared via Calendly from /contact/ai-consultant",
  "Follow-up task created for audit review",
] as const;

const productPanels = [
  {
    title: "Assistant Session",
    eyebrow: "AI Consultant",
    accent: "cyan",
    lines: ["Stage: operational_friction", "Current tools: Microsoft 365, Airtable, Calendly", "Next prompt: scheduling process"],
    href: "/contact/ai-consultant",
  },
  {
    title: "Readiness Score",
    eyebrow: "Assessment Engine",
    accent: "emerald",
    lines: ["Score: 78 / 100", "Priority: High", "Hours saved: 12-25 / month"],
    href: "/contact/assessment",
  },
  {
    title: "Automation Roadmap",
    eyebrow: "Roadmap Generator",
    accent: "sky",
    lines: ["Immediate: lead routing + follow-up", "Next: CRM workflow cleanup", "Growth: reporting and orchestration"],
    href: "/contact/ai-consultant",
  },
  {
    title: "Admin Activity",
    eyebrow: "Operations Hub",
    accent: "violet",
    lines: ["Lead created", "Consultant session finished", "Booking context generated"],
    href: "/admin/access",
  },
  {
    title: "Lead Detail",
    eyebrow: "Structured Record",
    accent: "amber",
    lines: ["Company context attached", "Recommended solutions linked", "Booking provider status visible"],
    href: "/contact",
  },
  {
    title: "Dashboard Metrics",
    eyebrow: "Executive View",
    accent: "cyan",
    lines: ["Pipeline overview", "Recent activity", "Tasks and opportunities"],
    href: "/admin/access",
  },
] as const;

function FlowStep({
  index,
  title,
  detail,
  status,
}: {
  index: number;
  title: string;
  detail: string;
  status: string;
}) {
  return (
    <div className="technical-panel scan-line relative p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="status-pill">
            <span className="signal-dot" />
            {status}
          </div>
          <h3 className="mt-4 font-display text-xl font-semibold text-white">{title}</h3>
          <p className="mt-3 text-sm leading-6 text-slate-300">{detail}</p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/[0.04] px-3 py-2 text-sm font-semibold text-cyan">
          0{index + 1}
        </div>
      </div>
    </div>
  );
}

function ProductPreviewPanel({
  title,
  eyebrow,
  accent,
  lines,
  href,
}: {
  title: string;
  eyebrow: string;
  accent: string;
  lines: readonly string[];
  href: string;
}) {
  const accentClass =
    accent === "emerald"
      ? "bg-emerald-400"
      : accent === "amber"
        ? "bg-amber-400"
        : accent === "violet"
          ? "bg-violet-400"
          : accent === "sky"
            ? "bg-sky-400"
            : "bg-cyan";

  return (
    <Link href={href} className="technical-panel block p-5 hover:border-cyan/35">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-400">{eyebrow}</p>
          <h3 className="mt-3 font-display text-2xl font-semibold text-white">{title}</h3>
        </div>
        <div className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-300">
          Preview
        </div>
      </div>
      <div className="mt-5 rounded-[22px] border border-white/10 bg-slate-950/70 p-4">
        <div className="mb-4 flex items-center gap-2">
          <span className={`h-2.5 w-2.5 rounded-full ${accentClass}`} />
          <span className="text-xs uppercase tracking-[0.24em] text-slate-400">RunOnAuto Panel</span>
        </div>
        <div className="space-y-3">
          {lines.map((line) => (
            <div key={line} className="rounded-2xl border border-white/8 bg-white/[0.03] px-3 py-3 text-sm text-slate-200">
              {line}
            </div>
          ))}
        </div>
      </div>
    </Link>
  );
}

export function HomeCommandCenter() {
  return (
    <>
      <SectionShell className="pt-10 md:pt-14">
        <div className="grid items-start gap-8 lg:grid-cols-[0.96fr_1.04fr]">
          <div>
            <div className="status-pill">
              <span className="signal-dot" />
              Live Automation Command Center
            </div>
            <p className="section-kicker mt-6">RunOnAuto | Enterprise AI Automation Consultancy</p>
            <h1 className="mt-6 max-w-5xl font-display text-5xl font-semibold leading-[0.98] tracking-[-0.05em] text-white md:text-7xl">
              Put Your Business on Autopilot.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
              RunOnAuto helps growing businesses eliminate repetitive work, respond to leads faster, connect their systems, and scale operations using an automation-first operating model.
            </p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <Link
                href="/contact/ai-consultant"
                className="rounded-full bg-cyan px-7 py-4 text-center text-sm font-semibold text-ink hover:bg-white"
              >
                Launch AI Consultant
              </Link>
              <Link
                href="/contact"
                className="rounded-full border border-cyan/35 bg-cyan/10 px-7 py-4 text-center text-sm font-semibold text-cyan hover:border-cyan/70 hover:bg-cyan/15"
              >
                Book Free Automation Audit
              </Link>
              <Link
                href="#automation-flow"
                className="rounded-full border border-white/15 px-7 py-4 text-center text-sm font-semibold text-white hover:border-white/40 hover:bg-white/5"
              >
                View Automation Flow
              </Link>
            </div>
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              <div className="metric-tile">
                <p className="text-sm uppercase tracking-[0.18em] text-slate-400">System Focus</p>
                <p className="mt-3 font-display text-2xl font-semibold text-white">Lead to Ops</p>
                <p className="mt-2 text-sm text-slate-300">From first inquiry through CRM, booking, tasks, and reporting.</p>
              </div>
              <div className="metric-tile">
                <p className="text-sm uppercase tracking-[0.18em] text-slate-400">Operating Model</p>
                <p className="mt-3 font-display text-2xl font-semibold text-white">Hub-Owned</p>
                <p className="mt-2 text-sm text-slate-300">The Operations Hub owns the data instead of disconnected vendors.</p>
              </div>
              <div className="metric-tile">
                <p className="text-sm uppercase tracking-[0.18em] text-slate-400">Consulting Mode</p>
                <p className="mt-3 font-display text-2xl font-semibold text-white">Product-Led</p>
                <p className="mt-2 text-sm text-slate-300">A working automation platform, not just a static advisory site.</p>
              </div>
            </div>
          </div>

          <div className="technical-panel command-grid relative overflow-hidden p-6 md:p-7">
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan/60 to-transparent" />
            <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-cyan">Automation System Preview</p>
                <h2 className="mt-3 font-display text-3xl font-semibold text-white">RunOnAuto live workflow stack</h2>
              </div>
              <div className="status-pill">
                <span className="signal-dot" />
                Active flow
              </div>
            </div>

            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {systemSignals.map((signal) => (
                <div key={signal.label} className="metric-tile">
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-xs uppercase tracking-[0.18em] text-slate-400">{signal.label}</p>
                    <span className={signal.tone === "good" ? "signal-dot" : "h-2.5 w-2.5 rounded-full bg-cyan"} />
                  </div>
                  <p className="mt-3 text-lg font-semibold text-white">{signal.value}</p>
                </div>
              ))}
            </div>

            <div className="mt-6 rounded-[24px] border border-white/10 bg-slate-950/74 p-5">
              <div className="flex items-center justify-between gap-3">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-400">Lead Journey Timeline</p>
                <span className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-emerald-300">
                  In motion
                </span>
              </div>
              <div className="mt-5 grid gap-3">
                {automationFlow.slice(0, 4).map((step, index) => (
                  <div key={step.title} className="grid grid-cols-[auto_1fr] gap-3">
                    <div className="flex flex-col items-center">
                      <div className="signal-dot" />
                      {index < 3 ? <div className="flow-track mt-2 h-10 w-px" /> : null}
                    </div>
                    <div className="rounded-2xl border border-white/8 bg-white/[0.03] px-4 py-3">
                      <div className="flex items-center justify-between gap-3">
                        <p className="font-semibold text-white">{step.title}</p>
                        <span className="text-[11px] uppercase tracking-[0.2em] text-slate-400">{step.status}</span>
                      </div>
                      <p className="mt-2 text-sm leading-6 text-slate-300">{step.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </SectionShell>

      <SectionShell className="pt-6 md:pt-10">
        <div className="technical-panel p-6 md:p-8">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="section-kicker">Working System, Not a Brochure</p>
              <h2 className="mt-4 max-w-3xl font-display text-3xl font-semibold tracking-[-0.03em] text-white md:text-4xl">
                The public experience mirrors the actual automation stack behind the audit.
              </h2>
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              {dashboardMetrics.map((metric) => (
                <div key={metric.label} className="metric-tile min-w-[160px]">
                  <p className="text-xs uppercase tracking-[0.18em] text-slate-400">{metric.label}</p>
                  <p className="mt-3 font-display text-2xl font-semibold text-white">{metric.value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </SectionShell>

      <SectionShell className="pt-10 md:pt-14">
        <div className="grid gap-8 lg:grid-cols-[0.92fr_1.08fr]">
          <div>
            <SectionHeading
              eyebrow="Operations Hub"
              title="Visitors should understand the system before they hear the pitch."
              description="RunOnAuto is designed around a central Operations Hub that owns leads, companies, contacts, opportunities, tasks, booking context, and activity. That shifts the business from manual follow-up dependency to an operating system mindset."
              veil
            />
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="glass-panel p-5">
                <p className="text-xs uppercase tracking-[0.18em] text-slate-400">Data ownership</p>
                <p className="mt-3 text-sm leading-6 text-slate-200">Everything routes back through the hub instead of being trapped inside one assistant or one vendor.</p>
              </div>
              <div className="glass-panel p-5">
                <p className="text-xs uppercase tracking-[0.18em] text-slate-400">Operational intelligence</p>
                <p className="mt-3 text-sm leading-6 text-slate-200">Every lead, assessment, handoff, and task becomes a visible timeline event.</p>
              </div>
            </div>
          </div>
          <div className="technical-panel float-card p-6">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-xs uppercase tracking-[0.22em] text-slate-400">Automation System Preview</p>
                <h3 className="mt-3 font-display text-3xl font-semibold text-white">Operations Hub snapshot</h3>
              </div>
              <span className="status-pill">
                <span className="signal-dot" />
                System of record
              </span>
            </div>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              <div className="rounded-[24px] border border-white/10 bg-white/[0.03] p-5">
                <p className="text-xs uppercase tracking-[0.18em] text-slate-400">Pipeline Overview</p>
                <div className="mt-4 space-y-3">
                  {["New 18", "Qualified 11", "Discovery 8", "Proposal 5"].map((item) => (
                    <div key={item} className="flex items-center justify-between rounded-2xl border border-white/8 px-3 py-3 text-sm text-slate-200">
                      <span>{item.split(" ")[0]}</span>
                      <span className="font-semibold text-white">{item.split(" ")[1]}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="rounded-[24px] border border-white/10 bg-white/[0.03] p-5">
                <p className="text-xs uppercase tracking-[0.18em] text-slate-400">Recent Activity</p>
                <div className="mt-4 space-y-3">
                  {activityItems.map((item) => (
                    <div key={item} className="rounded-2xl border border-white/8 px-3 py-3 text-sm text-slate-200">
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </SectionShell>

      <SectionShell id="automation-flow">
        <div>
          <SectionHeading
            eyebrow="Automation Flow"
            title="From captured lead to booked audit to visible next action."
            description="The point is not just automation for its own sake. The point is to create a flow where lead handling, qualification, CRM updates, booking, and operational follow-up reinforce each other instead of falling apart between tools."
            veil
          />
          <div className="mt-10 grid gap-4 lg:grid-cols-3">
            {automationFlow.map((step, index) => (
              <FlowStep
                key={step.title}
                index={index}
                title={step.title}
                detail={step.detail}
                status={step.status}
              />
            ))}
          </div>
        </div>
      </SectionShell>

      <SectionShell className="bg-mist text-ink">
        <div>
          <SectionHeading
            eyebrow="System Cards"
            title="Core system modules, not generic service buckets."
            description="These are the pieces visitors can actually interact with today or understand as working platform layers behind the engagement."
            light
          />
          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {systemCards.map((card) => (
              <Link key={card.title} href={card.href} className="technical-panel-light block p-6 hover:border-slateblue/35">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-xs uppercase tracking-[0.18em] text-slateblue">{card.status}</p>
                    <h3 className="mt-3 font-display text-2xl font-semibold text-ink">{card.title}</h3>
                  </div>
                  <div className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-slateblue">
                    Module
                  </div>
                </div>
                <p className="mt-4 text-sm leading-6 text-steel">{card.description}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {card.bullets.map((bullet) => (
                    <span key={bullet} className="status-pill-light">
                      {bullet}
                    </span>
                  ))}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </SectionShell>

      <SectionShell>
        <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
          <div>
            <SectionHeading
              eyebrow="The Cost of Manual Work"
              title="The real drag is not one task. It is the chain reaction between them."
              description="When lead response is slow, CRM updates are manual, booking context is incomplete, and reporting is delayed, the problem compounds. RunOnAuto is positioned to remove the chain reaction, not just automate one step in isolation."
              veil
            />
            <div className="mt-8 space-y-4">
              {[
                "Manual intake creates lag before qualification starts.",
                "Disconnected tools make CRM hygiene depend on discipline instead of system design.",
                "Booking without context slows the audit and weakens follow-up quality.",
                "Reporting trails reality because no shared timeline owns the truth.",
              ].map((item) => (
                <div key={item} className="glass-panel p-5 text-sm leading-6 text-slate-200">
                  {item}
                </div>
              ))}
            </div>
          </div>
          <div className="grid gap-5">
            <PlaceholderAsset
              filename="before-after-manual-vs-ai.webp"
              label="Manual Work vs AI-Driven Operations"
              aspectClassName="aspect-[16/11]"
            />
            <PlaceholderAsset
              filename="workflow-lead-to-crm.webp"
              label="Lead to CRM Workflow"
              aspectClassName="aspect-[16/11]"
            />
          </div>
        </div>
      </SectionShell>

      <SectionShell>
        <div>
          <SectionHeading
            eyebrow="Product Previews"
            title="The public site now behaves more like a platform surface."
            description="Instead of relying on oversized decorative proof, these panels preview the actual product layers behind RunOnAuto: assistant sessions, readiness scoring, roadmap generation, activity history, lead records, and dashboard visibility."
            veil
          />
          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {productPanels.map((panel) => (
              <ProductPreviewPanel key={panel.title} {...panel} />
            ))}
          </div>
        </div>
      </SectionShell>

      <SectionShell className="bg-mist text-ink">
        <div>
          <SectionHeading
            eyebrow="Industries"
            title="Industry automation patterns mapped as operating workflows."
            description="RunOnAuto focuses on environments where intake speed, coordination, documentation, and follow-up all affect growth and client experience."
            light
          />
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {[
              "industry-financial-services.webp",
              "industry-mortgage-broker.webp",
              "industry-healthcare.webp",
              "industry-legal.webp",
              "industry-contractor.webp",
              "industry-real-estate.webp",
            ].map((filename, index) => (
              <div key={filename} className="technical-panel-light overflow-hidden p-5">
                <PlaceholderAsset
                  filename={filename}
                  label={industries[index].name}
                  tone="light"
                  aspectClassName="aspect-square"
                />
                <div className="px-1 pb-1 pt-5">
                  <h3 className="font-display text-[30px] font-semibold leading-[1.04] tracking-[-0.03em] text-ink">
                    {industries[index].name}
                  </h3>
                  <p className="mt-3 text-base leading-7 text-steel">{industries[index].description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </SectionShell>

      <SectionShell>
        <div className="grid gap-8 lg:grid-cols-[1.02fr_0.98fr]">
          <div className="technical-panel p-8">
            <p className="section-kicker">Trusted by Business Professionals</p>
            <h2 className="mt-4 section-title">Professional proof, framed around operational trust.</h2>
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
          <div className="grid gap-5">
            <PlaceholderAsset
              filename="testimonial-background.webp"
              label="Client Testimonial Environment"
              aspectClassName="aspect-[4/3]"
            />
            <div className="glass-panel p-6">
              <p className="text-xs uppercase tracking-[0.18em] text-slate-400">Why the proof matters</p>
              <p className="mt-4 text-sm leading-7 text-slate-200">
                The positioning is intentionally conservative: clean systems, disciplined follow-up, and automation that feels dependable rather than theatrical.
              </p>
            </div>
          </div>
        </div>
      </SectionShell>

      <SectionShell>
        <div className="grid gap-8 lg:grid-cols-[0.92fr_1.08fr]">
          <div>
            <SectionHeading
              eyebrow="Built on Enterprise Technology Experience"
              title="Sharper system design, better orchestration, more credible execution."
              description="The technical posture is less about using every tool and more about connecting the right systems cleanly: CRM architecture, workflow automation, reporting, AI assistance, and operational visibility."
              veil
            />
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {techStack.map((item) => (
                <div key={item} className="glass-panel px-5 py-4 text-sm text-slate-200">
                  {item}
                </div>
              ))}
            </div>
          </div>
          <div className="grid gap-5">
            <PlaceholderAsset
              filename="integration-ecosystem.webp"
              label="Enterprise Integration Ecosystem"
              aspectClassName="aspect-[16/11]"
            />
            <PlaceholderAsset
              filename="dashboard-reporting-automation.webp"
              label="Dashboard Reporting Automation"
              aspectClassName="aspect-[16/11]"
            />
          </div>
        </div>
      </SectionShell>

      <SectionShell className="bg-mist text-ink">
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="technical-panel-light p-8">
            <p className="section-kicker text-slateblue">ROI Planning Preview</p>
            <h2 className="mt-4 section-title-light">Estimate the operational cost of delay, duplication, and weak follow-up.</h2>
            <p className="mt-5 section-copy-light">
              The ROI layer is positioned as a planning surface rather than hype. It is meant to translate friction into practical hours, execution drag, and implementation priority.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              <span className="status-pill-light">Response speed</span>
              <span className="status-pill-light">Admin burden</span>
              <span className="status-pill-light">Workflow lag</span>
            </div>
          </div>
          <div className="technical-panel-light p-8">
            <p className="section-kicker text-slateblue">Founder Preview</p>
            <h2 className="mt-4 section-title-light">A systems-minded implementation partner, not a trend-chasing AI shop.</h2>
            <p className="mt-5 section-copy-light">
              The founder positioning should feel operational, practical, and execution-oriented: better systems, clearer workflows, and automation architecture that can support future products and services.
            </p>
            <Link href="/about" className="mt-8 inline-flex text-sm font-semibold text-slateblue hover:text-ink">
              Learn About RunOnAuto
            </Link>
          </div>
        </div>
      </SectionShell>

      <SectionShell>
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <SectionHeading
              eyebrow="FAQ"
              title="Questions businesses ask when they are evaluating automation seriously."
              veil
            />
          </div>
          <div className="space-y-4">
            {faqs.map((faq) => (
              <div key={faq.question} className="technical-panel p-7">
                <h3 className="text-xl font-semibold text-white">{faq.question}</h3>
                <p className="mt-3 text-slate-300">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </SectionShell>

      <SectionShell>
        <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="technical-panel p-10">
            <p className="section-kicker">Final CTA</p>
            <h2 className="mt-4 section-title">Run the system, not just the conversation.</h2>
            <p className="mt-5 section-copy">
              RunOnAuto is designed to reduce manual handoff work, improve lead response speed, keep CRM operations cleaner, and make the next automation priority obvious before implementation starts.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Link
                href="/contact/ai-consultant"
                className="rounded-full bg-cyan px-7 py-4 text-center text-sm font-semibold text-ink hover:bg-white"
              >
                Launch AI Consultant
              </Link>
              <Link
                href="/contact"
                className="rounded-full border border-cyan/35 bg-cyan/10 px-7 py-4 text-center text-sm font-semibold text-cyan hover:border-cyan/70 hover:bg-cyan/15"
              >
                Book Free Automation Audit
              </Link>
            </div>
          </div>
          <PlaceholderAsset
            filename="cta-ai-operations-center.webp"
            label="AI Operations Center CTA"
            aspectClassName="aspect-[4/3]"
          />
        </div>
      </SectionShell>
    </>
  );
}
