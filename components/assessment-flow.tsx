"use client";

import { useState } from "react";
import Link from "next/link";
import { AuditDeliverablesPreview } from "@/components/audit-deliverables-preview";
import { BookingHandoff } from "@/components/booking-handoff";
import { PrivacyNote } from "@/components/privacy-note";
import { BookingContext, RecommendedSolutionSlug } from "@/lib/intake-types";

type AssessmentForm = {
  businessType: string;
  teamSize: string;
  currentTools: string[];
  biggestManualBottleneck: string;
  leadResponseSpeed: string;
  schedulingProcess: string;
  crmProcessMaturity: string;
  reportingVisibility: string;
  monthlyLeadVolume: string;
  name: string;
  email: string;
  companyName: string;
};

type AssessmentResult = {
  leadId: string;
  bookingContext: BookingContext;
  readinessScore: number;
  implementationPriority: "Low" | "Moderate" | "High";
  estimatedMonthlyHoursSavedRange: {
    low: number;
    high: number;
  };
  recommendedSolutionSlugs: RecommendedSolutionSlug[];
};

const toolOptions = ["Microsoft 365", "HubSpot", "Salesforce", "Google Workspace", "Airtable", "Zapier / Make / n8n"];

const steps = [
  "Business type",
  "Team size",
  "Current tools",
  "Biggest manual bottleneck",
  "Lead response speed",
  "Scheduling process",
  "CRM/process maturity",
  "Reporting visibility",
  "Monthly lead volume",
  "Contact details",
] as const;

const initialForm: AssessmentForm = {
  businessType: "",
  teamSize: "",
  currentTools: [],
  biggestManualBottleneck: "",
  leadResponseSpeed: "",
  schedulingProcess: "",
  crmProcessMaturity: "",
  reportingVisibility: "",
  monthlyLeadVolume: "",
  name: "",
  email: "",
  companyName: "",
};

const lightSelectClassName = "light-native-field w-full rounded-2xl border border-slate-200 bg-white px-4 py-4 text-ink";

export function AssessmentFlow() {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState<AssessmentForm>(initialForm);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<AssessmentResult | null>(null);

  const validateCurrentStep = () => {
    switch (step) {
      case 0:
        return form.businessType.trim() ? null : "Select your business type.";
      case 1:
        return form.teamSize ? null : "Select your team size.";
      case 2:
        return form.currentTools.length ? null : "Select at least one current tool.";
      case 3:
        return form.biggestManualBottleneck ? null : "Select the biggest manual bottleneck.";
      case 4:
        return form.leadResponseSpeed ? null : "Select your lead response speed.";
      case 5:
        return form.schedulingProcess ? null : "Select your scheduling process.";
      case 6:
        return form.crmProcessMaturity ? null : "Select your CRM/process maturity.";
      case 7:
        return form.reportingVisibility ? null : "Select your reporting visibility.";
      case 8:
        return form.monthlyLeadVolume ? null : "Select your monthly lead volume.";
      case 9:
        if (!form.name.trim()) return "Name is required.";
        if (!form.email.trim()) return "Email is required.";
        if (!form.companyName.trim()) return "Company is required.";
        return null;
      default:
        return null;
    }
  };

  const nextStep = () => {
    const validationError = validateCurrentStep();
    setError(validationError);
    if (validationError) return;
    setStep((current) => Math.min(current + 1, steps.length - 1));
  };

  const previousStep = () => {
    setError(null);
    setStep((current) => Math.max(current - 1, 0));
  };

  const toggleTool = (tool: string) => {
    setForm((current) => ({
      ...current,
      currentTools: current.currentTools.includes(tool)
        ? current.currentTools.filter((item) => item !== tool)
        : [...current.currentTools, tool],
    }));
  };

  const handleSubmit = async () => {
    const validationError = validateCurrentStep();
    setError(validationError);
    if (validationError) return;

    setSubmitting(true);

    try {
      const response = await fetch("/api/leads/assessment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          businessType: form.businessType,
          teamSize: form.teamSize,
          currentTools: form.currentTools,
          biggestManualBottleneck: form.biggestManualBottleneck,
          leadResponseSpeed: form.leadResponseSpeed,
          schedulingProcess: form.schedulingProcess,
          crmProcessMaturity: form.crmProcessMaturity,
          reportingVisibility: form.reportingVisibility,
          monthlyLeadVolume: form.monthlyLeadVolume,
          companyName: form.companyName,
          contact: {
            name: form.name,
            email: form.email,
          },
        }),
      });

      const payload = await response.json();

      if (!response.ok) {
        setError(payload.error ?? "Unable to complete the assessment.");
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
        readinessScore: payload.result.readinessScore,
        implementationPriority: payload.result.implementationPriority,
        estimatedMonthlyHoursSavedRange: payload.result.estimatedMonthlyHoursSavedRange,
        recommendedSolutionSlugs: payload.result.recommendedSolutionSlugs,
      });
    } catch {
      setError("Something went wrong while completing the assessment.");
    } finally {
      setSubmitting(false);
    }
  };

  if (result) {
    return (
      <div className="space-y-6">
        <div className="light-panel p-8">
          <p className="section-kicker text-slateblue">Assessment Result</p>
          <h2 className="mt-4 section-title-light">Your Automation Readiness Score</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <div className="rounded-[24px] border border-slate-200 bg-slate-50 p-5">
              <p className="text-sm text-steel">Readiness Score</p>
              <p className="mt-2 font-display text-5xl text-ink">{result.readinessScore}</p>
            </div>
            <div className="rounded-[24px] border border-slate-200 bg-slate-50 p-5">
              <p className="text-sm text-steel">Implementation Priority</p>
              <p className="mt-2 font-display text-3xl text-ink">{result.implementationPriority}</p>
            </div>
            <div className="rounded-[24px] border border-slate-200 bg-slate-50 p-5">
              <p className="text-sm text-steel">Estimated Monthly Hours Saved</p>
              <p className="mt-2 font-display text-3xl text-ink">
                {result.estimatedMonthlyHoursSavedRange.low}-{result.estimatedMonthlyHoursSavedRange.high} hrs
              </p>
            </div>
            <div className="rounded-[24px] border border-slate-200 bg-slate-50 p-5">
              <p className="text-sm text-steel">Recommended Solutions</p>
              <div className="mt-3 flex flex-wrap gap-2">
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
          <p className="mt-6 text-steel">
            This result uses conservative readiness and time-saved ranges intended to guide the next conversation, not to overstate ROI.
          </p>
          <div className="mt-6 rounded-[24px] border border-emerald-200 bg-emerald-50 p-5 text-sm leading-6 text-emerald-900">
            <p className="font-semibold">Your readiness result has been captured.</p>
            <p className="mt-2">
              We captured your business context, current tools, manual bottlenecks, scheduling process, and reporting visibility so the audit can start with a clearer operating picture.
            </p>
            <p className="mt-2">
              Next: book the audit below or launch the AI Consultant if you want a more guided discovery conversation before booking.
            </p>
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            <div className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slateblue">What happens next</p>
              <p className="mt-2 text-sm text-ink">RunOnAuto uses this result to prepare your audit agenda.</p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slateblue">What to do now</p>
              <p className="mt-2 text-sm text-ink">Book the audit or continue with the AI Consultant.</p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slateblue">Response expectation</p>
              <p className="mt-2 text-sm text-ink">Usually within one business day if no calendar slot is booked.</p>
            </div>
          </div>
          <div className="mt-6">
            <AuditDeliverablesPreview description="What RunOnAuto will prepare from your readiness result before the audit conversation." />
          </div>
        </div>
        <BookingHandoff bookingContext={result.bookingContext} />
      </div>
    );
  }

  return (
    <div className="light-panel p-8">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="section-kicker text-slateblue">Step {step + 1} of {steps.length}</p>
          <h2 className="mt-3 font-display text-3xl text-ink">{steps[step]}</h2>
        </div>
        <div className="w-32 rounded-full bg-slate-200">
          <div
            className="h-2 rounded-full bg-ink"
            style={{ width: `${((step + 1) / steps.length) * 100}%` }}
          />
        </div>
      </div>

      <div className="mt-8 space-y-5 text-ink">
        {step === 0 ? (
          <label className="grid gap-2 text-sm font-medium text-ink">
            Business type
            <select
              value={form.businessType}
              onChange={(event) => setForm((current) => ({ ...current, businessType: event.target.value }))}
              className={lightSelectClassName}
            >
              <option value="">Select business type</option>
              <option>Financial advisor</option>
              <option>Mortgage broker</option>
              <option>Insurance agency</option>
              <option>Medical practice</option>
              <option>Law firm</option>
              <option>Contractor</option>
              <option>Real estate</option>
              <option>Professional services</option>
            </select>
          </label>
        ) : null}

        {step === 1 ? (
          <label className="grid gap-2 text-sm font-medium text-ink">
            Team size
            <select
              value={form.teamSize}
              onChange={(event) => setForm((current) => ({ ...current, teamSize: event.target.value }))}
              className={lightSelectClassName}
            >
              <option value="">Select team size</option>
              <option value="1-5">1-5</option>
              <option value="6-15">6-15</option>
              <option value="16-50">16-50</option>
              <option value="51+">51+</option>
            </select>
          </label>
        ) : null}

        {step === 2 ? (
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
        ) : null}

        {step === 3 ? (
          <label className="grid gap-2 text-sm font-medium text-ink">
            Biggest manual bottleneck
            <select
              value={form.biggestManualBottleneck}
              onChange={(event) => setForm((current) => ({ ...current, biggestManualBottleneck: event.target.value }))}
              className={lightSelectClassName}
            >
              <option value="">Select biggest manual bottleneck</option>
              <option value="slow lead follow-up">Slow lead follow-up</option>
              <option value="manual onboarding and paperwork">Manual onboarding and paperwork</option>
              <option value="poor crm consistency">Poor CRM consistency</option>
              <option value="weak reporting visibility">Weak reporting visibility</option>
              <option value="too much scheduling and intake admin">Too much scheduling and intake admin</option>
            </select>
          </label>
        ) : null}

        {step === 4 ? (
          <select
            value={form.leadResponseSpeed}
            onChange={(event) => setForm((current) => ({ ...current, leadResponseSpeed: event.target.value }))}
            className={lightSelectClassName}
          >
            <option value="">Select lead response speed</option>
            <option>Within 15 minutes</option>
            <option>Within a few hours</option>
            <option>Same day</option>
            <option>More than 24 hours</option>
          </select>
        ) : null}

        {step === 5 ? (
          <select
            value={form.schedulingProcess}
            onChange={(event) => setForm((current) => ({ ...current, schedulingProcess: event.target.value }))}
            className={lightSelectClassName}
          >
            <option value="">Select scheduling process</option>
            <option>Mostly manual by email or phone</option>
            <option>Mixed manual and calendar links</option>
            <option>Standardized but still hands-on</option>
            <option>Mostly automated</option>
          </select>
        ) : null}

        {step === 6 ? (
          <select
            value={form.crmProcessMaturity}
            onChange={(event) => setForm((current) => ({ ...current, crmProcessMaturity: event.target.value }))}
            className={lightSelectClassName}
          >
            <option value="">Select CRM/process maturity</option>
            <option>Mostly manual</option>
            <option>Partially standardized</option>
            <option>Documented but inconsistent</option>
            <option>Well-defined and measured</option>
          </select>
        ) : null}

        {step === 7 ? (
          <select
            value={form.reportingVisibility}
            onChange={(event) => setForm((current) => ({ ...current, reportingVisibility: event.target.value }))}
            className={lightSelectClassName}
          >
            <option value="">Select reporting visibility</option>
            <option>Mostly manual and delayed</option>
            <option>Limited visibility</option>
            <option>Some dashboards, low confidence</option>
            <option>Strong visibility</option>
          </select>
        ) : null}

        {step === 8 ? (
          <select
            value={form.monthlyLeadVolume}
            onChange={(event) => setForm((current) => ({ ...current, monthlyLeadVolume: event.target.value }))}
            className={lightSelectClassName}
          >
            <option value="">Select monthly lead volume</option>
            <option value="0-25">0-25</option>
            <option value="26-100">26-100</option>
            <option value="101-300">101-300</option>
            <option value="301+">301+</option>
          </select>
        ) : null}

        {step === 9 ? (
          <div className="grid gap-4">
            <input
              value={form.name}
              onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))}
              className="light-native-field rounded-2xl border border-slate-200 px-4 py-4"
              placeholder="Your name"
            />
            <input
              value={form.email}
              onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))}
              className="light-native-field rounded-2xl border border-slate-200 px-4 py-4"
              placeholder="you@company.com"
            />
            <input
              value={form.companyName}
              onChange={(event) => setForm((current) => ({ ...current, companyName: event.target.value }))}
              className="light-native-field rounded-2xl border border-slate-200 px-4 py-4"
              placeholder="Company name"
            />
            <PrivacyNote />
          </div>
        ) : null}
      </div>

      {error ? (
        <div className="mt-5 rounded-2xl border border-red-200 bg-red-50 px-4 py-4 text-sm text-red-700" aria-live="polite">
          {error} If the issue continues, you can use the contact form or try the AI consultant instead.
        </div>
      ) : null}

      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <button
          type="button"
          onClick={previousStep}
          disabled={step === 0}
          className="rounded-full border border-slate-300 px-6 py-4 text-sm font-semibold text-ink disabled:opacity-50"
        >
          Back
        </button>
        {step < steps.length - 1 ? (
          <button
            type="button"
            onClick={nextStep}
            className="rounded-full bg-ink px-6 py-4 text-sm font-semibold text-white"
          >
            Continue
          </button>
        ) : (
          <button
            type="button"
            onClick={handleSubmit}
            disabled={submitting}
            className="rounded-full bg-ink px-6 py-4 text-sm font-semibold text-white disabled:opacity-70"
          >
            {submitting ? "Calculating..." : "See My Readiness Result"}
          </button>
        )}
      </div>
    </div>
  );
}
