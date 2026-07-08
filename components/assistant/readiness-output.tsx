import { AssistantReadinessScore } from "@/lib/assistant/types";

export function AssistantReadinessOutput({
  readiness,
}: {
  readiness: AssistantReadinessScore;
}) {
  return (
    <div className="light-panel p-7">
      <p className="section-kicker text-slateblue">Readiness Score</p>
      <div className="mt-4 flex items-end justify-between gap-4">
        <div>
          <p className="font-display text-5xl text-ink">{readiness.score}</p>
          <p className="mt-2 text-sm font-semibold uppercase tracking-[0.2em] text-slateblue">
            {readiness.band}
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-steel">
          Estimated monthly hours saved: {readiness.estimatedMonthlyHoursSavedRange.low}-
          {readiness.estimatedMonthlyHoursSavedRange.high}
        </div>
      </div>
      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        {Object.entries(readiness.factors).map(([key, value]) => (
          <div key={key} className="rounded-2xl border border-slate-200 px-4 py-4">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slateblue">
              {key.replace(/([A-Z])/g, " $1").trim()}
            </p>
            <p className="mt-2 text-2xl font-semibold text-ink">{value}/20</p>
          </div>
        ))}
      </div>
      <div className="mt-6 space-y-2 text-sm leading-6 text-steel">
        {readiness.rationale.map((item) => (
          <p key={item}>{item}</p>
        ))}
      </div>
    </div>
  );
}
