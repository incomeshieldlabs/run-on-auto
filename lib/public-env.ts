function readString(value: string | undefined, fallback: string) {
  return value?.trim() ? value : fallback;
}

export const publicAppEnv = {
  siteUrl: readString(process.env.NEXT_PUBLIC_SITE_URL, "http://localhost:3000"),
  bookingProvider: readString(process.env.BOOKING_PROVIDER, "calendly"),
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
};
