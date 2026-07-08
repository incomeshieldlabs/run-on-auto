import { appEnv } from "@/lib/env";
import {
  BookingContext,
  BookingContextInput,
  BookingProvider,
} from "@/lib/intake-types";

export interface BookingProviderAdapter {
  getBookingUrl(context: BookingContextInput): string;
  prepareBookingHandoff(context: BookingContextInput): BookingContext;
  getProviderName(): string;
  supportsPrefill(): boolean;
  supportsAvailabilityLookup(): boolean;
  supportsDirectScheduling(): boolean;
  isConfigured(): boolean;
}

function buildSafePublicQuery(context: BookingContextInput) {
  return Object.fromEntries(
    Object.entries({
      leadId: context.leadId,
      sessionId: context.sessionId,
      name: context.contactName,
      email: context.contactEmail,
      company: context.companyName,
      source: context.source,
    }).filter((entry): entry is [string, string] => Boolean(entry[1])),
  );
}

function appendQuery(url: string, query: Record<string, string>) {
  const target = new URL(url);
  for (const [key, value] of Object.entries(query)) {
    target.searchParams.set(key, value);
  }
  return target.toString();
}

function buildContext(
  provider: BookingProvider,
  providerName: string,
  providerMessage: string,
  context: BookingContextInput,
  bookingUrl: string,
  capabilities: {
    supportsPrefill: boolean;
    supportsAvailabilityLookup: boolean;
    supportsDirectScheduling: boolean;
    isConfigured: boolean;
  },
): BookingContext {
  return {
    provider,
    providerName,
    bookingUrl,
    ctaLabel: "Book Free Automation Audit",
    source: context.source,
    leadId: context.leadId,
    sessionId: context.sessionId,
    companyId: context.companyId,
    contactName: context.contactName,
    contactEmail: context.contactEmail,
    companyName: context.companyName,
    readinessScore: context.readinessScore,
    recommendedSolutions: context.recommendedSolutions,
    auditAgenda: context.auditAgenda,
    publicQuery: buildSafePublicQuery(context),
    supportsPrefill: capabilities.supportsPrefill,
    supportsAvailabilityLookup: capabilities.supportsAvailabilityLookup,
    supportsDirectScheduling: capabilities.supportsDirectScheduling,
    isConfigured: capabilities.isConfigured,
    providerMessage,
  };
}

class CalendlyBookingProvider implements BookingProviderAdapter {
  getProviderName() {
    return "Calendly";
  }

  supportsPrefill() {
    return true;
  }

  supportsAvailabilityLookup() {
    return false;
  }

  supportsDirectScheduling() {
    return false;
  }

  isConfigured() {
    return Boolean(appEnv.calendlyUrl.trim());
  }

  getBookingUrl(context: BookingContextInput) {
    return appendQuery(appEnv.calendlyUrl, buildSafePublicQuery(context));
  }

  prepareBookingHandoff(context: BookingContextInput) {
    return buildContext(
      "calendly",
      this.getProviderName(),
      "Choose a time through Calendly. Your Outlook availability is already protected.",
      context,
      this.getBookingUrl(context),
      {
        supportsPrefill: this.supportsPrefill(),
        supportsAvailabilityLookup: this.supportsAvailabilityLookup(),
        supportsDirectScheduling: this.supportsDirectScheduling(),
        isConfigured: this.isConfigured(),
      },
    );
  }
}

class OutlookBookingProvider implements BookingProviderAdapter {
  getProviderName() {
    return "Outlook";
  }

  supportsPrefill() {
    return false;
  }

  supportsAvailabilityLookup() {
    return true;
  }

  supportsDirectScheduling() {
    return true;
  }

  isConfigured() {
    return Boolean(
      appEnv.outlookClientId &&
        appEnv.outlookClientSecret &&
        appEnv.outlookTenantId &&
        appEnv.outlookRedirectUri &&
        appEnv.outlookCalendarUser,
    );
  }

  getBookingUrl() {
    return appEnv.calendlyUrl;
  }

  prepareBookingHandoff(context: BookingContextInput) {
    return buildContext(
      "outlook",
      this.getProviderName(),
      "Outlook booking is planned for direct calendar scheduling. Use Calendly or custom booking until Microsoft Graph credentials are configured.",
      context,
      this.getBookingUrl(),
      {
        supportsPrefill: this.supportsPrefill(),
        supportsAvailabilityLookup: this.supportsAvailabilityLookup(),
        supportsDirectScheduling: this.supportsDirectScheduling(),
        isConfigured: this.isConfigured(),
      },
    );
  }
}

class GoogleBookingProvider implements BookingProviderAdapter {
  getProviderName() {
    return "Google Calendar";
  }

  supportsPrefill() {
    return false;
  }

  supportsAvailabilityLookup() {
    return false;
  }

  supportsDirectScheduling() {
    return false;
  }

  isConfigured() {
    return Boolean(
      appEnv.googleCalendarClientId &&
        appEnv.googleCalendarClientSecret &&
        appEnv.googleCalendarRedirectUri &&
        appEnv.googleCalendarId,
    );
  }

  getBookingUrl() {
    return appEnv.googleCalendarUrl;
  }

  prepareBookingHandoff(context: BookingContextInput) {
    return buildContext(
      "google",
      this.getProviderName(),
      "Google Calendar direct booking is planned for a future integration. Use Calendly or custom booking until Google credentials are configured.",
      context,
      this.getBookingUrl(),
      {
        supportsPrefill: this.supportsPrefill(),
        supportsAvailabilityLookup: this.supportsAvailabilityLookup(),
        supportsDirectScheduling: this.supportsDirectScheduling(),
        isConfigured: this.isConfigured(),
      },
    );
  }
}

class CustomBookingProvider implements BookingProviderAdapter {
  getProviderName() {
    return "Custom Booking";
  }

  supportsPrefill() {
    return true;
  }

  supportsAvailabilityLookup() {
    return false;
  }

  supportsDirectScheduling() {
    return false;
  }

  isConfigured() {
    return Boolean(appEnv.customBookingUrl.trim());
  }

  getBookingUrl(context: BookingContextInput) {
    return appendQuery(appEnv.customBookingUrl, buildSafePublicQuery(context));
  }

  prepareBookingHandoff(context: BookingContextInput) {
    return buildContext(
      "custom",
      this.getProviderName(),
      "Choose a time using the configured booking link.",
      context,
      this.getBookingUrl(context),
      {
        supportsPrefill: this.supportsPrefill(),
        supportsAvailabilityLookup: this.supportsAvailabilityLookup(),
        supportsDirectScheduling: this.supportsDirectScheduling(),
        isConfigured: this.isConfigured(),
      },
    );
  }
}

class MockBookingProvider implements BookingProviderAdapter {
  getProviderName() {
    return "Demo Booking";
  }

  supportsPrefill() {
    return false;
  }

  supportsAvailabilityLookup() {
    return false;
  }

  supportsDirectScheduling() {
    return false;
  }

  isConfigured() {
    return false;
  }

  getBookingUrl() {
    return appEnv.customBookingUrl;
  }

  prepareBookingHandoff(context: BookingContextInput) {
    return buildContext(
      "mock",
      this.getProviderName(),
      "Booking is in demo mode.",
      context,
      this.getBookingUrl(),
      {
        supportsPrefill: this.supportsPrefill(),
        supportsAvailabilityLookup: this.supportsAvailabilityLookup(),
        supportsDirectScheduling: this.supportsDirectScheduling(),
        isConfigured: this.isConfigured(),
      },
    );
  }
}

export function getBookingProvider(providerName: BookingProvider = appEnv.bookingProvider) {
  switch (providerName) {
    case "calendly":
      return new CalendlyBookingProvider();
    case "outlook":
      return new OutlookBookingProvider();
    case "google":
      return new GoogleBookingProvider();
    case "mock":
      return new MockBookingProvider();
    case "custom":
    default:
      return new CustomBookingProvider();
  }
}

export function buildBookingContext(context: BookingContextInput) {
  return getBookingProvider().prepareBookingHandoff(context);
}

export function createBookingContextForProvider(
  provider: BookingProvider,
  context: BookingContextInput,
) {
  return getBookingProvider(provider).prepareBookingHandoff(context);
}

export function createSafePublicBookingQuery(context: BookingContextInput) {
  return buildSafePublicQuery(context);
}
