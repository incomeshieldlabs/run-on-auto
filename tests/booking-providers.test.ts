import test from "node:test";
import assert from "node:assert/strict";
import { BookingContextInput } from "@/lib/intake-types";
import {
  createBookingContextForProvider,
  createSafePublicBookingQuery,
  getBookingProvider,
} from "@/lib/booking";

const sampleContext: BookingContextInput = {
  leadId: "lead_123",
  sessionId: "session_456",
  companyId: "company_internal",
  contactName: "Avery Cole",
  contactEmail: "avery@northpeaklegal.com",
  companyName: "NorthPeak Legal",
  source: "/contact/ai-consultant" as const,
  readinessScore: 78,
  recommendedSolutions: ["workflow-automation", "crm-automation"],
  auditAgenda: [
    "Review the current workflow",
    "Identify the first automation win",
  ],
};

test("provider selection returns the requested provider", () => {
  assert.equal(getBookingProvider("calendly").getProviderName(), "Calendly");
  assert.equal(getBookingProvider("outlook").getProviderName(), "Outlook");
  assert.equal(getBookingProvider("google").getProviderName(), "Google Calendar");
  assert.equal(getBookingProvider("custom").getProviderName(), "Custom Booking");
  assert.equal(getBookingProvider("mock").getProviderName(), "Demo Booking");
});

test("calendly booking context appends safe public query params", () => {
  const context = createBookingContextForProvider("calendly", sampleContext);
  const url = new URL(context.bookingUrl);

  assert.equal(context.provider, "calendly");
  assert.equal(context.supportsPrefill, true);
  assert.equal(url.searchParams.get("leadId"), sampleContext.leadId);
  assert.equal(url.searchParams.get("sessionId"), sampleContext.sessionId);
  assert.equal(url.searchParams.get("name"), sampleContext.contactName);
  assert.equal(url.searchParams.get("email"), sampleContext.contactEmail);
  assert.equal(url.searchParams.get("company"), sampleContext.companyName);
  assert.equal(url.searchParams.get("source"), sampleContext.source);
});

test("safe public booking query excludes internal-only fields", () => {
  const query = createSafePublicBookingQuery(sampleContext);

  assert.equal(query.leadId, sampleContext.leadId);
  assert.equal(query.sessionId, sampleContext.sessionId);
  assert.equal(query.name, sampleContext.contactName);
  assert.equal(query.email, sampleContext.contactEmail);
  assert.equal(query.company, sampleContext.companyName);
  assert.equal(query.source, sampleContext.source);
  assert.equal("companyId" in query, false);
  assert.equal("readinessScore" in query, false);
  assert.equal("recommendedSolutions" in query, false);
  assert.equal("auditAgenda" in query, false);
});

test("outlook placeholder advertises future capabilities without direct scheduling yet", () => {
  const context = createBookingContextForProvider("outlook", sampleContext);

  assert.equal(context.provider, "outlook");
  assert.equal(context.supportsAvailabilityLookup, true);
  assert.equal(context.supportsDirectScheduling, true);
  assert.equal(context.isConfigured, false);
  assert.match(context.providerMessage, /Microsoft Graph credentials are configured/i);
});

test("mock provider stays in demo mode", () => {
  const context = createBookingContextForProvider("mock", sampleContext);

  assert.equal(context.provider, "mock");
  assert.equal(context.isConfigured, false);
  assert.equal(context.supportsPrefill, false);
  assert.equal(context.providerMessage, "Booking is in demo mode.");
});
