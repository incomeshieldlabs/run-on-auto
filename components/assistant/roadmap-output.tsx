import Link from "next/link";
import { AssistantStructuredOutput } from "@/lib/assistant/types";

export function AssistantRoadmapOutput({
  output,
}: {
  output: AssistantStructuredOutput;
}) {
  if (!output.roadmap) return null;

  return (
    <div className="light-panel p-7">
      <p className="section-kicker text-slateblue">Roadmap Output</p>
      <h3 className="mt-4 font-display text-3xl text-ink">Draft Automation Roadmap</h3>
      <p className="mt-4 text-steel">{output.roadmap.summary}</p>
      <div className="mt-7 grid gap-4 xl:grid-cols-3">
        <div className="rounded-[24px] border border-slate-200 bg-slate-50 p-5">
          <h4 className="text-lg font-semibold text-ink">Immediate Wins</h4>
          <ul className="mt-4 space-y-3 text-sm text-steel">
            {output.roadmap.immediateWins.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <div className="rounded-[24px] border border-slate-200 bg-slate-50 p-5">
          <h4 className="text-lg font-semibold text-ink">Next Phase</h4>
          <ul className="mt-4 space-y-3 text-sm text-steel">
            {output.roadmap.nextPhase.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <div className="rounded-[24px] border border-slate-200 bg-slate-50 p-5">
          <h4 className="text-lg font-semibold text-ink">Growth Phase</h4>
          <ul className="mt-4 space-y-3 text-sm text-steel">
            {output.roadmap.growthPhase.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
      {output.recommendations?.length ? (
        <div className="mt-7">
          <h4 className="text-lg font-semibold text-ink">Recommended Solutions</h4>
          <div className="mt-4 flex flex-wrap gap-3">
            {output.recommendations.map((item) => (
              <Link
                key={item.solutionSlug}
                href={`/solutions/${item.solutionSlug}`}
                className="rounded-full border border-slate-300 px-4 py-2 text-sm text-ink"
              >
                {item.solutionSlug}
              </Link>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}
