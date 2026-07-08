import { readinessMetrics } from "@/lib/site-content";

export function ReadinessScorecard() {
  return (
    <div className="light-panel p-8">
      <p className="section-kicker text-slateblue">Assessment Output</p>
      <h2 className="mt-4 section-title-light">Automation Readiness Scorecard</h2>
      <p className="mt-5 section-copy-light">
        This experience is intentionally designed as a premium advisory output, not a toy calculator. Business logic is reserved for a later phase.
      </p>
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {readinessMetrics.map((metric) => (
          <div key={metric} className="rounded-[24px] border border-slate-200 bg-slate-50 px-5 py-5">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slateblue">
              Placeholder
            </p>
            <h3 className="mt-3 text-lg font-semibold text-ink">{metric}</h3>
            <p className="mt-2 text-sm text-steel">
              Reserved for future scoring logic and advisory output.
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
