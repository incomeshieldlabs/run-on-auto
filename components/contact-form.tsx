"use client";

import { useState } from "react";
import { AuditDeliverablesPreview } from "@/components/audit-deliverables-preview";
import { BookingHandoff } from "@/components/booking-handoff";
import { PrivacyNote } from "@/components/privacy-note";
import { BookingContext } from "@/lib/intake-types";

type FormState = {
  name: string;
  email: string;
  companyName: string;
  businessType: string;
  notes: string;
};

type SuccessState = {
  leadId: string;
  bookingContext: BookingContext;
  name: string;
  email: string;
  company: string;
};

const initialState: FormState = {
  name: "",
  email: "",
  companyName: "",
  businessType: "",
  notes: "",
};

const lightFieldClassName = "light-native-field rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-slateblue";

export function ContactForm() {
  const [form, setForm] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);
  const [success, setSuccess] = useState<SuccessState | null>(null);

  const validate = () => {
    const nextErrors: Partial<Record<keyof FormState, string>> = {};

    if (!form.name.trim()) nextErrors.name = "Name is required.";
    if (!form.email.trim()) nextErrors.email = "Email is required.";
    if (!form.companyName.trim()) nextErrors.companyName = "Company is required.";
    if (!form.businessType.trim()) nextErrors.businessType = "Business type is required.";
    if (!form.notes.trim()) nextErrors.notes = "Please describe what you want to automate.";

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setApiError(null);

    if (!validate()) {
      return;
    }

    setSubmitting(true);

    try {
      const response = await fetch("/api/leads/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contact: {
            name: form.name,
            email: form.email,
          },
          companyName: form.companyName,
          businessType: form.businessType,
          notes: form.notes,
        }),
      });

      const payload = await response.json();

      if (!response.ok) {
        setApiError(payload.error ?? "Unable to submit your request right now.");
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

      setSuccess({
        leadId: payload.leadId,
        bookingContext: payload.bookingContext,
        name: form.name,
        email: form.email,
        company: form.companyName,
      });
      setForm(initialState);
    } catch {
      setApiError("Something went wrong while saving your request.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      <form className="light-panel grid gap-5 p-8" onSubmit={handleSubmit} noValidate>
        <label className="grid gap-2 text-sm font-medium text-ink">
          Name
          <input
            value={form.name}
            onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))}
            aria-invalid={Boolean(errors.name)}
            autoComplete="name"
            className={lightFieldClassName}
            placeholder="Your name"
          />
          {errors.name ? <span className="text-sm text-red-600">{errors.name}</span> : null}
        </label>
        <label className="grid gap-2 text-sm font-medium text-ink">
          Email
          <input
            type="email"
            value={form.email}
            onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))}
            aria-invalid={Boolean(errors.email)}
            autoComplete="email"
            className={lightFieldClassName}
            placeholder="you@company.com"
          />
          {errors.email ? <span className="text-sm text-red-600">{errors.email}</span> : null}
        </label>
        <label className="grid gap-2 text-sm font-medium text-ink">
          Company
          <input
            value={form.companyName}
            onChange={(event) => setForm((current) => ({ ...current, companyName: event.target.value }))}
            aria-invalid={Boolean(errors.companyName)}
            autoComplete="organization"
            className={lightFieldClassName}
            placeholder="Company name"
          />
          {errors.companyName ? <span className="text-sm text-red-600">{errors.companyName}</span> : null}
        </label>
        <label className="grid gap-2 text-sm font-medium text-ink">
          Business type
          <input
            value={form.businessType}
            onChange={(event) => setForm((current) => ({ ...current, businessType: event.target.value }))}
            aria-invalid={Boolean(errors.businessType)}
            className={lightFieldClassName}
            placeholder="Mortgage broker, advisory firm, medical practice, contractor..."
          />
          {errors.businessType ? <span className="text-sm text-red-600">{errors.businessType}</span> : null}
        </label>
        <label className="grid gap-2 text-sm font-medium text-ink">
          What do you want to automate?
          <textarea
            value={form.notes}
            onChange={(event) => setForm((current) => ({ ...current, notes: event.target.value }))}
            aria-invalid={Boolean(errors.notes)}
            className={`${lightFieldClassName} min-h-40`}
            placeholder="Tell us about your bottlenecks, handoffs, reporting issues, or workflow pain points."
          />
          {errors.notes ? <span className="text-sm text-red-600">{errors.notes}</span> : null}
        </label>
        <PrivacyNote />
        {apiError ? (
          <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-4 text-sm text-red-700" aria-live="polite">
            {apiError} You can also try the readiness assessment or contact RunOnAuto directly if this keeps happening.
          </div>
        ) : null}
        <button
          disabled={submitting}
          className="rounded-full bg-ink px-6 py-4 text-sm font-semibold text-white hover:bg-slateblue disabled:cursor-not-allowed disabled:opacity-70"
        >
          {submitting ? "Submitting..." : "Book Free Automation Audit"}
        </button>
        {success ? (
          <div className="rounded-[24px] border border-emerald-200 bg-emerald-50 p-5 text-sm leading-6 text-emerald-900" aria-live="polite">
            <p className="font-semibold">Your audit request has been captured.</p>
            <p className="mt-2">
              We captured your contact details, company context, business type, and automation priorities so the next conversation starts with real workflow context instead of a blank slate.
            </p>
            <p className="mt-2">
              Next: use the booking handoff below or expect follow-up within one business day if you prefer direct contact.
            </p>
          </div>
        ) : null}
      </form>
      {success ? (
        <div className="space-y-6">
          <div className="light-panel p-8">
            <p className="section-kicker text-slateblue">What We Captured</p>
            <h3 className="mt-4 font-display text-3xl text-ink">Your audit handoff is prepared.</h3>
            <div className="mt-6 grid gap-4 md:grid-cols-3">
              <div className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slateblue">Contact</p>
                <p className="mt-2 text-sm text-ink">{success.name}</p>
                <p className="text-sm text-steel">{success.email}</p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slateblue">Business</p>
                <p className="mt-2 text-sm text-ink">{success.company}</p>
                <p className="text-sm text-steel">Free automation audit request</p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slateblue">What to do now</p>
                <p className="mt-2 text-sm text-ink">Book the audit below or wait for follow-up.</p>
                <p className="text-sm text-steel">Typical response: within one business day.</p>
              </div>
            </div>
            <div className="mt-6">
              <AuditDeliverablesPreview />
            </div>
          </div>
          <BookingHandoff bookingContext={success.bookingContext} />
        </div>
      ) : null}
    </div>
  );
}
