import {
  BookingProvider,
  CRMProvider,
  NotificationProvider,
} from "@/lib/intake-types";

type LeadRepositoryProvider = "local-json" | "supabase" | "postgres";

type AppEnv = {
  siteUrl: string;
  ownerNotificationEmail: string;
  crmProvider: CRMProvider;
  bookingProvider: BookingProvider;
  notificationProvider: NotificationProvider;
  leadRepositoryProvider: LeadRepositoryProvider;
  calendlyUrl: string;
  googleCalendarUrl: string;
  customBookingUrl: string;
  smtpHost: string;
  smtpPort: string;
  smtpUser: string;
  smtpPassword: string;
  slackWebhookUrl: string;
  outlookClientId: string;
  outlookClientSecret: string;
  outlookTenantId: string;
  outlookRedirectUri: string;
  outlookCalendarUser: string;
  outlookDefaultMeetingDurationMinutes: string;
  googleCalendarClientId: string;
  googleCalendarClientSecret: string;
  googleCalendarRedirectUri: string;
  googleCalendarId: string;
  adminDevMode: boolean;
  adminAccessEnabled: boolean;
  adminAccessKey: string;
};

function readString(value: string | undefined, fallback: string) {
  return value?.trim() ? value : fallback;
}

function readEnum<T extends string>(
  value: string | undefined,
  allowed: readonly T[],
  fallback: T,
  name: string,
): T {
  if (!value) return fallback;
  if ((allowed as readonly string[]).includes(value)) return value as T;
  throw new Error(`Invalid ${name} value "${value}". Allowed: ${allowed.join(", ")}`);
}

function readBoolean(value: string | undefined, fallback: boolean) {
  if (!value) return fallback;
  return value === "true";
}

const crmProviders = ["mock", "hubspot", "gohighlevel", "airtable"] as const;
const bookingProviders = ["custom", "calendly", "google", "outlook", "mock"] as const;
const notificationProviders = ["mock", "email", "slack"] as const;
const leadRepositoryProviders = ["local-json", "supabase", "postgres"] as const;

export const appEnv: AppEnv = {
  siteUrl: readString(process.env.NEXT_PUBLIC_SITE_URL, "http://localhost:3000"),
  ownerNotificationEmail: readString(
    process.env.OWNER_NOTIFICATION_EMAIL,
    "owner@runonauto.local",
  ),
  crmProvider: readEnum(process.env.CRM_PROVIDER, crmProviders, "mock", "CRM_PROVIDER"),
  bookingProvider: readEnum(
    process.env.BOOKING_PROVIDER,
    bookingProviders,
    "calendly",
    "BOOKING_PROVIDER",
  ),
  notificationProvider: readEnum(
    process.env.NOTIFICATION_PROVIDER,
    notificationProviders,
    "mock",
    "NOTIFICATION_PROVIDER",
  ),
  leadRepositoryProvider: readEnum(
    process.env.LEAD_REPOSITORY_PROVIDER,
    leadRepositoryProviders,
    "local-json",
    "LEAD_REPOSITORY_PROVIDER",
  ),
  calendlyUrl: readString(
    process.env.NEXT_PUBLIC_CALENDLY_URL,
    "https://calendly.com/runonauto/free-automation-audit",
  ),
  googleCalendarUrl: readString(
    process.env.NEXT_PUBLIC_GOOGLE_CALENDAR_URL,
    "https://calendar.google.com/calendar/u/0/appointments/schedules",
  ),
  customBookingUrl: readString(
    process.env.NEXT_PUBLIC_CUSTOM_BOOKING_URL,
    "https://booking.runonauto.co/free-automation-audit",
  ),
  smtpHost: readString(process.env.SMTP_HOST, "smtp.local"),
  smtpPort: readString(process.env.SMTP_PORT, "1025"),
  smtpUser: readString(process.env.SMTP_USER, ""),
  smtpPassword: readString(process.env.SMTP_PASSWORD, ""),
  slackWebhookUrl: readString(process.env.SLACK_WEBHOOK_URL, ""),
  outlookClientId: readString(process.env.OUTLOOK_CLIENT_ID, ""),
  outlookClientSecret: readString(process.env.OUTLOOK_CLIENT_SECRET, ""),
  outlookTenantId: readString(process.env.OUTLOOK_TENANT_ID, ""),
  outlookRedirectUri: readString(process.env.OUTLOOK_REDIRECT_URI, ""),
  outlookCalendarUser: readString(process.env.OUTLOOK_CALENDAR_USER, ""),
  outlookDefaultMeetingDurationMinutes: readString(
    process.env.OUTLOOK_DEFAULT_MEETING_DURATION_MINUTES,
    "30",
  ),
  googleCalendarClientId: readString(process.env.GOOGLE_CALENDAR_CLIENT_ID, ""),
  googleCalendarClientSecret: readString(process.env.GOOGLE_CALENDAR_CLIENT_SECRET, ""),
  googleCalendarRedirectUri: readString(process.env.GOOGLE_CALENDAR_REDIRECT_URI, ""),
  googleCalendarId: readString(process.env.GOOGLE_CALENDAR_ID, ""),
  adminDevMode: readBoolean(process.env.ADMIN_DEV_MODE, true),
  adminAccessEnabled: readBoolean(process.env.ADMIN_ACCESS_ENABLED, false),
  adminAccessKey: readString(process.env.ADMIN_ACCESS_KEY, "runonauto-dev-access"),
};
