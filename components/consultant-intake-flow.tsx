"use client";

import { useState } from "react";
import Link from "next/link";
import { BookingHandoff } from "@/components/booking-handoff";
import { PrivacyNote } from "@/components/privacy-note";
import { BookingContext, RecommendedSolutionSlug } from "@/lib/intake-types";

type ConsultantForm = {
  businessType: string;
  topOperationalProblem: string;
  currentTools: string[];
  leadCustomerProcess: string;
  desiredOutcome: string;
  name: string;
  email: string;
  companyName: string;
};

type ConsultantResult = {
  leadId: string;
  bookingContext: BookingContext;
  roadmap: {
    immediateWins: string[];
    nextPhase: string[];
    growthPhase: string[];
    roadmapSummary: string;
  };
  recommendedSolutionSlugs: RecommendedSolutionSlug[];
};

const toolOptions = ["Microsoft 365", "HubSpot", "Salesforce", "Google Workspace", "Airtable", "Zapier / Make / n8n"];

const initialForm: ConsultantForm = {
  businessType: "",
  topOperationalProblem: "",
  currentTools: [],
  leadCustomerProcess: "",
  desiredOutcome: "",
  name: "",
  email: "",
  companyName: "",
};

export function ConsultantIntakeFlow() {
  const [form, setForm] = useState<ConsultantForm>(initialForm);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<ConsultantResult | null>(null);

  const toggleTool = (tool: string) => {
    setForm((current) => ({
      ...current,
      currentTools: current.currentTools.includes(tool)
        ? current.currentTools.filter((item) => item !== tool)
        : [...current.currentTools, tool],
    }));
  };

  const validate = () => {
    if (!form.businessType.trim()) return "Business type is required.";
    if (!form.topOperationalProblem.trim()) return "Top operational problem is required.";
    if (!form.currentTools.length) return "Select at least one tool.";
    if (!form.leadCustomerProcess.trim()) return "Lead/customer process is required.";
    if (!form.desiredOutcome.trim()) return "Desired outcome is required.";
    if (!form.name.trim()) return "Name is required.";
    if (!form.email.trim()) return "Email is required.";
    if (!form.companyName.trim()) return "Company is required.";
    return null;
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationError = validate();
    setError(validationError);
    if (validationError) return;

    setSubmitting(true);

    try {
      const response = await fetch("/api/leads/consultant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          businessType: form.businessType,
          topOperationalProblem: form.topOperationalProblem,
          currentTools: form.currentTools,
          leadCustomerProcess: form.leadCustomerProcess,
          desiredOutcome: form.desiredOutcome,
          companyName: form.companyName,
          contact: {
            name: form.name,
            email: form.email,
          },
        }),
      });

      const payload = await response.json();

      if (!response.ok) {
        setError(payload.error ?? "Unable to generate the consultant preview.");
        return;
      }

      localStorage.setItem(
        "runonauto_booking_context",
        JSON.stringify({
          leadId: payload.leadId,
          bookingContext: payload.bookingContext,
          name: form.name,
          email: form.email,
          company: form.companyName,
        }),
      );

      setResult({
        leadId: payload.leadId,
        bookingContext: payload.bookingContext,
        roadmap: payload.roadmap,
        recommendedSolutionSlugs: payload.recommendedSolutionSlugs,
      });
    } catch {
      setError("Something went wrong while generating the consultant preview.");
    } finally {
      setSubmitting(false);
    }
  };

  if (result) {
    return (
      <div className="space-y-6">
        <div className="light-panel p-8">
          <p className="section-kicker text-slateblue">Guided Output</p>
          <h2 className="mt-4 section-title-light">Draft Automation Roadmap</h2>
          <p className="mt-5 section-copy-light">{result.roadmap.roadmapSummary}</p>
          <div className="mt-8 grid gap-5 lg:grid-cols-3">
            <div className="rounded-[24px] border border-slate-200 bg-slate-50 p-5">
              <h3 className="text-lg font-semibold text-ink">Immediate Wins</h3>
              <ul className="mt-4 space-y-3 text-sm text-steel">
                {result.roadmap.immediateWins.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="rounded-[24px] border border-slate-200 bg-slate-50 p-5">
              <h3 className="text-lg font-semibold text-ink">Next Phase</h3>
              <ul className="mt-4 space-y-3 text-sm text-steel">
                {result.roadmap.nextPhase.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="rounded-[24px] border border-slate-200 bg-slate-50 p-5">
              <h3 className="text-lg font-semibold text-ink">Growth Phase</h3>
              <ul className="mt-4 space-y-3 text-sm text-steel">
                {result.roadmap.growthPhase.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
          <div className="mt-8">
            <h3 className="text-lg font-semibold text-ink">Recommended Solutions</h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {result.recommendedSolutionSlugs.map((slug) => (
                <Link
                  key={slug}
                  href={`/solutions/${slug}`}
                  className="rounded-full border border-slate-300 px-3 py-2 text-sm text-ink"
                >
                  {slug}
                </Link>
              ))}
            </div>
          </div>
        </div>
        <BookingHandoff bookingContext={result.bookingContext} />
      </div>
    );
  }

  return (
    <form className="light-panel grid gap-5 p-8" onSubmit={handleSubmit} noValidate>
      <label className="grid gap-2 text-sm font-medium text-ink">
        Business type
        <input
          value={form.businessType}
          onChange={(event) => setForm((current) => ({ ...current, businessType: event.target.value }))}
          className="rounded-2xl border border-slate-200 px-4 py-3 outline-none"
          placeholder="Advisory firm, mortgage broker, medical practice, law firm..."
        />
      </label>
      <label className="grid gap-2 text-sm font-medium text-ink">
        Top operational problem
        <input
          value={form.topOperationalProblem}
          onChange={(event) => setForm((current) => ({ ...current, topOperationalProblem: event.target.value }))}
          className="rounded-2xl border border-slate-200 px-4 py-3 outline-none"
          placeholder="Slow lead follow-up, manual onboarding, weak reporting visibility..."
        />
      </label>
      <div className="grid gap-3">
        <p className="text-sm font-medium text-ink">Tools used today</p>
        <div className="grid gap-3 md:grid-cols-2">
          {toolOptions.map((tool) => (
            <button
              type="button"
              key={tool}
              onClick={() => toggleTool(tool)}
              className={`rounded-2xl border px-4 py-4 text-left ${
                form.currentTools.includes(tool)
                  ? "border-ink bg-ink text-white"
                  : "border-slate-200 bg-white text-ink"
              }`}
            >
              {tool}
            </button>
          ))}
        </div>
      </div>
      <label className="grid gap-2 text-sm font-medium text-ink">
        Lead / customer process
        <textarea
          value={form.leadCustomerProcess}
          onChange={(event) => setForm((current) => ({ ...current, leadCustomerProcess: event.target.value }))}
          className="min-h-32 rounded-2xl border border-slate-200 px-4 py-3 outline-none"
          placeholder="Describe how a lead, prospect, patient, borrower, or client moves through your current process."
        />
      </label>
      <label className="grid gap-2 text-sm font-medium text-ink">
        Desired outcome
        <input
          value={form.desiredOutcome}
          onChange={(event) => setForm((current) => ({ ...current, desiredOutcome: event.target.value }))}
          className="rounded-2xl border border-slate-200 px-4 py-3 outline-none"
          placeholder="Faster lead response, cleaner operations, better reporting..."
        />
      </label>
      <div className="grid gap-4 md:grid-cols-3">
        <input
          value={form.name}
          onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))}
          className="rounded-2xl border border-slate-200 px-4 py-3 outline-none"
          placeholder="Your name"
        />
        <input
          value={form.email}
          onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))}
          className="rounded-2xl border border-slate-200 px-4 py-3 outline-none"
          placeholder="you@company.com"
        />
        <input
          value={form.companyName}
          onChange={(event) => setForm((current) => ({ ...current, companyName: event.target.value }))}
          className="rounded-2xl border border-slate-200 px-4 py-3 outline-none"
          placeholder="Company name"
        />
      </div>
      <PrivacyNote />
      {error ? <p className="text-sm text-red-600">{error}</p> : null}
      <button
        disabled={submitting}
        className="rounded-full bg-ink px-6 py-4 text-sm font-semibold text-white disabled:opacity-70"
      >
        {submitting ? "Generating..." : "Generate My Automation Roadmap"}
      </button>
    </form>
  );
}
