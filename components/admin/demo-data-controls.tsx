"use client";

import { useState } from "react";

type DemoState = {
  message: string;
  tone: "success" | "error";
};

async function postDemoAction(path: string) {
  const response = await fetch(path, { method: "POST" });
  const payload = (await response.json()) as {
    error?: string;
    result?: {
      leads: number;
      companies: number;
      activities: number;
    };
  };

  if (!response.ok) {
    throw new Error(payload.error ?? "The demo data action could not be completed.");
  }

  return payload;
}

export function DemoDataControls() {
  const [pendingAction, setPendingAction] = useState<"seed" | "reset" | null>(null);
  const [state, setState] = useState<DemoState | null>(null);

  async function runAction(action: "seed" | "reset") {
    setPendingAction(action);
    setState(null);

    try {
      const payload = await postDemoAction(action === "seed" ? "/api/demo/seed" : "/api/demo/reset");
      setState({
        tone: "success",
        message:
          action === "seed"
            ? `Demo data seeded. Leads: ${payload.result?.leads ?? 0}, companies: ${payload.result?.companies ?? 0}, activities: ${payload.result?.activities ?? 0}. Refresh the admin pages to review the populated records.`
            : "Local demo data reset completed. The Operations Hub is back to a clean state.",
      });
    } catch (error) {
      setState({
        tone: "error",
        message:
          error instanceof Error
            ? error.message
            : "The demo data action failed. Check development mode and try again.",
      });
    } finally {
      setPendingAction(null);
    }
  }

  return (
    <div className="light-panel p-8">
      <p className="section-kicker text-slateblue">Demo Controls</p>
      <h2 className="mt-4 font-display text-3xl text-ink">Seed or reset local demo data</h2>
      <p className="mt-4 max-w-3xl text-steel">
        These controls are development-only. Use them to populate a stakeholder-ready walkthrough
        or reset the Operations Hub before another demo run.
      </p>
      <div className="mt-6 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => void runAction("seed")}
          disabled={pendingAction !== null}
          className="rounded-full bg-ink px-5 py-3 text-sm font-semibold text-white disabled:opacity-60"
        >
          {pendingAction === "seed" ? "Seeding Demo Data..." : "Seed Demo Data"}
        </button>
        <button
          type="button"
          onClick={() => void runAction("reset")}
          disabled={pendingAction !== null}
          className="rounded-full border border-slate-300 px-5 py-3 text-sm font-semibold text-ink disabled:opacity-60"
        >
          {pendingAction === "reset" ? "Resetting..." : "Reset Demo Data"}
        </button>
      </div>
      {state ? (
        <div
          className={`mt-6 rounded-2xl px-4 py-4 text-sm ${
            state.tone === "success"
              ? "border border-emerald-200 bg-emerald-50 text-emerald-800"
              : "border border-red-200 bg-red-50 text-red-700"
          }`}
        >
          {state.message}
        </div>
      ) : null}
    </div>
  );
}
