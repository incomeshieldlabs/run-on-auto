# RunOnAuto Booking Providers

## Overview

RunOnAuto uses a hybrid booking provider architecture so the intake engine, assistant, and Operations Hub can prepare a consistent booking handoff without locking the product to a single scheduler.

The current design keeps Calendly available now while leaving clear extension points for Outlook / Microsoft Graph, Google Calendar, and custom booking links later.

## Architecture

Booking provider logic lives in:

- `lib/booking.ts`
- `lib/env.ts`
- `lib/intake-types.ts`

The provider interface supports:

- `getBookingUrl(context)`
- `prepareBookingHandoff(context)`
- `getProviderName()`
- `supportsPrefill()`
- `supportsAvailabilityLookup()`
- `supportsDirectScheduling()`
- `isConfigured()`

## Supported providers

### Calendly

- Provider key: `calendly`
- Status: active now
- URL source: `NEXT_PUBLIC_CALENDLY_URL`
- Prefill: supported for safe public fields
- Direct scheduling: no
- Availability lookup: no

Calendly is the current recommended production path because it gives a reliable live booking handoff without exposing private scheduling credentials in this app.

### Outlook / Microsoft Graph

- Provider key: `outlook`
- Status: placeholder only
- Future plan: Microsoft Graph OAuth plus server-side scheduling
- Prefill: not exposed publicly today
- Direct scheduling: planned in design, not implemented
- Availability lookup: planned in design, not implemented

If Outlook is selected without credentials, the provider returns safe placeholder messaging and a fallback handoff instead of attempting direct scheduling.

### Google Calendar

- Provider key: `google`
- Status: placeholder only
- Future plan: Google OAuth plus server-side scheduling
- Prefill: not exposed publicly today
- Direct scheduling: not implemented
- Availability lookup: not implemented

### Custom booking

- Provider key: `custom`
- Status: supported now
- URL source: `NEXT_PUBLIC_CUSTOM_BOOKING_URL`
- Prefill: safe public fields only
- Direct scheduling: no
- Availability lookup: no

### Mock booking

- Provider key: `mock`
- Status: demo-only fallback
- Purpose: local walkthroughs and safe non-production behavior

## Env variables

Current env variables:

- `BOOKING_PROVIDER`
- `NEXT_PUBLIC_CALENDLY_URL`
- `NEXT_PUBLIC_CUSTOM_BOOKING_URL`
- `NEXT_PUBLIC_GOOGLE_CALENDAR_URL`

Future Outlook placeholders:

- `OUTLOOK_CLIENT_ID`
- `OUTLOOK_CLIENT_SECRET`
- `OUTLOOK_TENANT_ID`
- `OUTLOOK_REDIRECT_URI`
- `OUTLOOK_CALENDAR_USER`
- `OUTLOOK_DEFAULT_MEETING_DURATION_MINUTES`

Future Google placeholders:

- `GOOGLE_CALENDAR_CLIENT_ID`
- `GOOGLE_CALENDAR_CLIENT_SECRET`
- `GOOGLE_CALENDAR_REDIRECT_URI`
- `GOOGLE_CALENDAR_ID`

## Booking context

The shared booking context includes:

- `leadId`
- `sessionId`
- `companyId`
- `contactName`
- `contactEmail`
- `companyName`
- `source`
- `readinessScore`
- `recommendedSolutions`
- `auditAgenda`

Public URLs only receive safe query parameters:

- `leadId`
- `sessionId`
- `name`
- `email`
- `company`
- `source`

Internal-only context such as `companyId`, `readinessScore`, `recommendedSolutions`, and `auditAgenda` remains inside the Operations Hub record.

## Provider switching

Set `BOOKING_PROVIDER` to one of:

- `calendly`
- `outlook`
- `google`
- `custom`
- `mock`

The intake engine and assistant reuse the same provider selection path, so changing the env variable updates booking behavior across:

- contact intake
- readiness assessment
- consultant intake
- AI consultant handoff

## Security notes

- Do not expose Outlook or Google client secrets to client bundles.
- Do not treat placeholder providers as real calendar integrations.
- Keep scheduling credentials on the server side when direct scheduling is implemented later.
- Keep the Operations Hub as the system of record for lead and booking context.
