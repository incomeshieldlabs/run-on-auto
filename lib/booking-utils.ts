export function isPlaceholderBookingUrl(url: string) {
  return (
    !url.trim() ||
    url.includes("booking.runonauto.co") ||
    url.includes("calendar.google.com/calendar/u/0/appointments/schedules") ||
    url.includes("calendly.com/runonauto/free-automation-audit")
  );
}
