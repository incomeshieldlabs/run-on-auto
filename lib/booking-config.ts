import { publicAppEnv } from "@/lib/public-env";

export const bookingConfig = {
  placeholderUrl: publicAppEnv.customBookingUrl,
  ctaLabel: "Book Free Automation Audit",
  provider: publicAppEnv.bookingProvider,
};
