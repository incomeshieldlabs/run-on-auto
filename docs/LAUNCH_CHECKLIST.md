# RunOnAuto Launch Checklist

## Environment

- Set `NEXT_PUBLIC_SITE_URL`
- Set `OWNER_NOTIFICATION_EMAIL`
- Set `CRM_PROVIDER`
- Set `BOOKING_PROVIDER`
- Set `NOTIFICATION_PROVIDER`
- Set `LEAD_REPOSITORY_PROVIDER`
- Set `NEXT_PUBLIC_CUSTOM_BOOKING_URL` or another real booking URL
- Set `ADMIN_ACCESS_ENABLED`
- Set `ADMIN_ACCESS_KEY`

## Admin security

- Replace the access-key gate with real authentication before production.
- Keep admin pages out of public search and navigation.
- Confirm admin cookies are HTTP-only in deployed environments.

## Storage and persistence

- Replace local JSON persistence with the intended production repository.
- Add database backups and retention policies.
- Validate write permissions for the production persistence target.

## Booking setup

- Set `BOOKING_PROVIDER` to the intended production provider.
- Configure `NEXT_PUBLIC_CALENDLY_URL` if using Calendly.
- Configure `NEXT_PUBLIC_CUSTOM_BOOKING_URL` if using custom booking.
- Add Outlook Microsoft Graph credentials only when direct scheduling is actually being implemented.
- Add Google Calendar credentials only when direct scheduling is actually being implemented.
- Verify booking handoff links do not point to placeholder domains.
- Confirm only safe public booking context is passed through booking URLs.
- Confirm provider-aware fallback copy is acceptable when Outlook, Google, or mock booking is selected.

## Provider notes

- Calendly is the active production-ready path in the current codebase.
- Outlook and Google providers are placeholders only and must not be treated as complete scheduling integrations.
- Mock booking is demo-only.

## Notifications

- Configure the real owner notification path.
- Configure lead confirmation delivery.
- Verify failure logging for CRM and notification adapters.

## Forms and assistant

- Submit the contact form successfully.
- Complete the readiness assessment successfully.
- Run the AI consultant through handoff successfully.
- Confirm user-facing error states are readable and actionable.

## SEO and visuals

- Verify metadata, titles, and canonical URLs.
- Confirm production image assets exist and are optimized.
- Check mobile hero, CTA sections, and admin table readability.

## Security

- Remove development-only demo seed access from production.
- Protect admin export routes with production auth.
- Verify no server-only secrets are exposed to client bundles.

## Deployment notes

- Run `npx tsc --noEmit`
- Run `npm run build`
- Run `npm test`
- Perform a final local walkthrough of homepage, intake flows, and admin pages
