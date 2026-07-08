# RunOnAuto Intake Engine

## Source Of Truth

This intake document is implementation-specific to RunOnAuto and should be read alongside [BUSINESS_AUTOMATION_OS_ARCHITECTURE.md](C:/Users/osila/Documents/Projects_Dec/run-on-auto/docs/platform/BUSINESS_AUTOMATION_OS_ARCHITECTURE.md).

Knowledge, registry intelligence, readiness prediction, and outcome learning strategy are defined in [KNOWLEDGE_INTELLIGENCE_ARCHITECTURE.md](C:/Users/osila/Documents/Projects_Dec/run-on-auto/docs/platform/KNOWLEDGE_INTELLIGENCE_ARCHITECTURE.md).

The longer-term institutional learning layer is defined in [KNOWLEDGE_ENGINE_ARCHITECTURE.md](C:/Users/osila/Documents/Projects_Dec/run-on-auto/docs/platform/KNOWLEDGE_ENGINE_ARCHITECTURE.md).

The platform architecture document defines the long-term ownership model:

- the platform owns the business data
- the Operations Hub is the system of record
- external providers remain adapters
- future assistants and modules should reuse the same controlled service boundaries

Use this document for current intake behavior and the platform architecture document for long-term direction.

## Overview

The intake engine powers three RunOnAuto entry points:

- `/contact`
- `/contact/assessment`
- `/contact/consultant-experience` internal preview / demo route

The primary public conversion path should favor `/contact/ai-consultant`, with the assessment and contact form acting as supporting or fallback entry points.

It is built to work locally with mock persistence and mock integrations today, while staying flexible enough to support real CRM, booking, notification, and database providers later.

## Lead Model

Shared intake types live in `lib/intake-types.ts`.

### Core types

- `ContactLead`
- `AssessmentLead`
- `ConsultantLead`
- `BusinessProfile`
- `AutomationPainPoints`
- `RecommendedSolutionSlug`
- `LeadScore`
- `FollowUpPriority`
- `SourcePage`
- `IntegrationStatus`
- `BookingContext`

### Shared lead shape

Each lead record stores:

- lead `id`
- lead `type`
- `contact`
- `businessProfile`
- `automationPainPoints`
- `recommendedSolutionSlugs`
- `leadScore`
- `followUpPriority`
- `sourcePage`
- `submissionTimestamp`
- `tags`
- `crmHandoffStatus`
- `notificationStatus`
- `bookingContext`

## API Routes

- `/api/leads/contact`
- `/api/leads/assessment`
- `/api/leads/consultant`

Each route:

1. validates the payload
2. creates a typed lead using `lib/lead-factory.ts`
3. stores the lead through the configured repository
4. hands the lead to the configured CRM adapter
5. hands the lead to the configured notification adapter
6. returns lead id plus booking handoff data

## Environment Variables

Environment configuration lives in:

- `.env.example`
- `lib/env.ts`

### Variables

- `NEXT_PUBLIC_SITE_URL`
- `OWNER_NOTIFICATION_EMAIL`
- `ADMIN_ACCESS_ENABLED`
- `ADMIN_ACCESS_KEY`
- `CRM_PROVIDER`
- `BOOKING_PROVIDER`
- `NOTIFICATION_PROVIDER`
- `LEAD_REPOSITORY_PROVIDER`
- `NEXT_PUBLIC_CUSTOM_BOOKING_URL`
- `NEXT_PUBLIC_CALENDLY_URL`
- `NEXT_PUBLIC_GOOGLE_CALENDAR_URL`
- `OUTLOOK_CLIENT_ID`
- `OUTLOOK_CLIENT_SECRET`
- `OUTLOOK_TENANT_ID`
- `OUTLOOK_REDIRECT_URI`
- `OUTLOOK_CALENDAR_USER`
- `OUTLOOK_DEFAULT_MEETING_DURATION_MINUTES`
- `GOOGLE_CALENDAR_CLIENT_ID`
- `GOOGLE_CALENDAR_CLIENT_SECRET`
- `GOOGLE_CALENDAR_REDIRECT_URI`
- `GOOGLE_CALENDAR_ID`
- `SMTP_HOST`
- `SMTP_PORT`
- `SMTP_USER`
- `SMTP_PASSWORD`
- `SLACK_WEBHOOK_URL`
- `ADMIN_DEV_MODE`

### Local defaults

The env layer provides safe local defaults for development so the app can build and run without real production credentials.

## Persistence Architecture

Persistence lives in `lib/persistence/leads-repository.ts`.

### Repository interface

- `saveLead()`
- `listLeads()`
- `getLeadById()`

### Implementations

- `LocalJsonLeadRepository`
- `SupabaseLeadRepository` placeholder
- `PostgresLeadRepository` placeholder

### Switching mechanism

Repository selection is controlled by `LEAD_REPOSITORY_PROVIDER`.

Current local storage:

- file: `data/leads.json`
- format: `{ "leads": [...] }`
- safe writes use a temp-file swap pattern
- previous contents are copied to a `.bak` file when available

## Scoring Logic

Scoring lives in `lib/intake-scoring.ts`.

### Assessment scoring factors

- team size
- monthly lead volume
- CRM/process maturity
- reporting visibility
- lead response speed
- current tool complexity

### Outputs

- `readinessScore`
- `implementationPriority`
- `estimatedMonthlyHoursSavedRange`
- `recommendedSolutionSlugs`

### Scoring philosophy

- conservative weighting
- no exaggerated financial claims
- practical readiness guidance rather than hype

## CRM Adapter Architecture

CRM adapters live in `lib/adapters/crm.ts`.

### Interface

- `createLead()`
- `updateLead()`
- `addNote()`
- `addTag()`
- `assignPriority()`

### Adapters

- `MockCRMAdapter`
- `HubSpotCRMAdapter` placeholder
- `GoHighLevelCRMAdapter` placeholder
- `AirtableCRMAdapter` placeholder

### CRM integration plan

1. keep the shared `CRMAdapter` contract stable
2. add provider-specific credential validation
3. map lead fields to provider-specific objects
4. persist returned external ids when real CRM sync is enabled

## Notification Adapter Architecture

Notification adapters live in `lib/adapters/notifications.ts`.

### Interface

- `notifyOwnerOfNewLead()`
- `sendLeadConfirmation()`

### Adapters

- `MockNotificationAdapter`
- `EmailNotificationAdapter` placeholder
- `SlackNotificationAdapter` placeholder

### Notification integration plan

1. support owner alerts first
2. add lead confirmation once copy and sender configuration are finalized
3. optionally support Slack or Teams internal alerts

## Booking Provider Plan

Booking abstractions live in:

- `lib/booking.ts`
- `lib/booking-config.ts`

### Providers

- `CalendlyBookingProvider`
- `OutlookBookingProvider` placeholder
- `GoogleBookingProvider` placeholder
- `CustomBookingProvider`
- `MockBookingProvider`

### Current behavior

- provider selection is controlled by `BOOKING_PROVIDER`
- booking handoff still works locally
- only safe public fields are embedded into booking URLs
- the browser stores booking context under `runonauto_booking_context`

### Standard booking context

Booking handoff uses a shared context shape with:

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

Only safe fields are passed into public URLs. Readiness score, internal company ids, recommended solutions, and audit agenda stay in the Operations Hub record rather than public query params.

### Production direction

1. select provider via `BOOKING_PROVIDER`
2. keep Calendly active now for live handoff links
3. add Microsoft Graph scheduling only after server-side OAuth and calendar permissions are configured
4. add Google Calendar direct scheduling only after server-side OAuth is configured
5. pass lead id and safe audit context into the booking flow

## Validation Rules

Validation is intentionally lightweight but stricter than placeholder-only intake:

- emails must match a basic valid email format
- names and company names are required and trimmed
- text fields are length-limited
- unsupported control characters and angle brackets are rejected
- assessment enum values are validated against allowed options

## Duplicate Matching Logic

When a lead is ingested into the Operations Hub:

- contacts are matched by email
- companies are matched by business email domain when available
- company names are normalized before fallback matching
- reused records generate timeline activity
- existing company context is updated with new source or tool information where useful

## Export Routes

Development-only export routes:

- `/api/admin/export/leads`
- `/api/admin/export/leads-csv`
- `/api/admin/export/companies`
- `/api/admin/export/activity`

## Production Auth Roadmap

- replace the temporary admin access key flow with real authentication
- add authorization rules by role
- protect admin export routes with the same auth layer

## Known Local-Storage Limitations

- JSON files remain development-only storage
- concurrent writes are still more limited than a real database
- `.bak` backups improve safety but do not replace durable production persistence

## Admin Review Pages

Development-only lead review pages:

- `/admin/leads`
- `/admin/leads/[id]`

These pages are intentionally marked as development-only and must not be treated as production-ready admin surfaces.

## Future AI Assistant Integration Plan

The current consultant experience is structured intake, not a live AI assistant.

Future assistant implementation can:

- reuse the same lead types
- reuse the same repository layer
- reuse the same CRM and notification adapters
- reuse the same booking handoff
- evolve the guided steps into a conversational assistant without replacing the intake engine

## Production Security Checklist

Before real deployment:

- add authentication and authorization to `/admin/leads` and `/admin/leads/[id]`
- verify that no private credentials are exposed to client bundles
- replace placeholder CRM adapters with credentialed integrations
- replace placeholder notification adapters with real providers
- confirm repository selection is environment-specific and production-safe
- review logging so sensitive lead data is not overexposed
- lock down admin routes at middleware or platform level
