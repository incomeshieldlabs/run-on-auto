import Link from "next/link";
import { BookingContext } from "@/lib/intake-types";

export function BookingHandoff({
  bookingContext,
}: {
  bookingContext: BookingContext;
}) {
  const fallbackHref = bookingContext.isConfigured ? bookingContext.bookingUrl : "/contact";
  const needsFallbackContact = !bookingContext.isConfigured || bookingContext.provider === "mock";
  const primaryLabel = bookingContext.isConfigured ? bookingContext.ctaLabel : "Request Audit Follow-up";
  const statusLine = bookingContext.isConfigured
    ? "Your booking handoff is ready. Choose a time now and RunOnAuto will use this context to prepare the audit."
    : "Booking is not configured on this environment yet. Your intake is still usable, and you can continue with direct contact instead of a broken-looking calendar step.";
  const safeLeadContext = [
    bookingContext.leadId ? `Lead: ${bookingContext.leadId}` : null,
    bookingContext.sessionId ? `Session: ${bookingContext.sessionId}` : null,
    bookingContext.source ? `Source: ${bookingContext.source}` : null,
  ]
    .filter(Boolean)
    .join(" • ");

  return (
    <div className="light-panel p-8">
      <p className="section-kicker text-slateblue">Booking Handoff</p>
      <h3 className="mt-4 font-display text-3xl text-ink">Book the audit or continue with direct follow-up.</h3>
      <p className="mt-4 text-steel">{bookingContext.providerMessage}</p>
      <div className="mt-5 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-4 text-sm leading-6 text-emerald-900">
        {statusLine}
      </div>
      <div className="mt-6 grid gap-4 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4 text-sm text-steel">
        <p>
          Provider: <span className="font-semibold text-ink">{bookingContext.providerName}</span>
        </p>
        <p>
          Booking status:{" "}
          <span className="font-semibold text-ink">
            {bookingContext.isConfigured ? "Configured" : "Placeholder / fallback"}
          </span>
        </p>
        <p>
          Capabilities:{" "}
          <span className="font-semibold text-ink">
            {bookingContext.supportsDirectScheduling ? "Direct scheduling ready in design" : "Handoff link only"}
            {" • "}
            {bookingContext.supportsAvailabilityLookup ? "Availability lookup planned" : "No availability lookup"}
            {" • "}
            {bookingContext.supportsPrefill ? "Supports safe prefill" : "No public prefill"}
          </span>
        </p>
        {safeLeadContext ? <p>{safeLeadContext}</p> : null}
        <p className="break-all">Booking URL: {bookingContext.bookingUrl || "Not configured yet"}</p>
      </div>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <Link
          href={fallbackHref}
          className="inline-flex rounded-full bg-ink px-6 py-4 text-sm font-semibold text-white hover:bg-slateblue"
        >
          {primaryLabel}
        </Link>
        {needsFallbackContact ? (
          <Link
            href="/contact"
            className="inline-flex rounded-full border border-slate-300 px-6 py-4 text-sm font-semibold text-ink hover:border-slateblue"
          >
            Book Free Automation Audit
          </Link>
        ) : null}
      </div>
    </div>
  );
}
