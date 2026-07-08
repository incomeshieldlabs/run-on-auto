# RunOnAuto Operations Hub

## Source Of Truth

This document describes the current RunOnAuto implementation of the broader platform direction captured in [BUSINESS_AUTOMATION_OS_ARCHITECTURE.md](C:/Users/osila/Documents/Projects_Dec/run-on-auto/docs/platform/BUSINESS_AUTOMATION_OS_ARCHITECTURE.md).

Knowledge, registry intelligence, readiness prediction, and outcome learning strategy are defined in [KNOWLEDGE_INTELLIGENCE_ARCHITECTURE.md](C:/Users/osila/Documents/Projects_Dec/run-on-auto/docs/platform/KNOWLEDGE_INTELLIGENCE_ARCHITECTURE.md).

The higher-level institutional learning system is defined in [KNOWLEDGE_ENGINE_ARCHITECTURE.md](C:/Users/osila/Documents/Projects_Dec/run-on-auto/docs/platform/KNOWLEDGE_ENGINE_ARCHITECTURE.md).

The business and product-strategy counterpart is defined in [BUSINESS_AUTOMATION_OS_PLATFORM_ECONOMICS.md](C:/Users/osila/Documents/Projects_Dec/run-on-auto/docs/platform/BUSINESS_AUTOMATION_OS_PLATFORM_ECONOMICS.md).

The current founder validation posture is defined in [BUSINESS_AUTOMATION_OS_VALIDATION_PROGRAM.md](C:/Users/osila/Documents/Projects_Dec/run-on-auto/docs/platform/BUSINESS_AUTOMATION_OS_VALIDATION_PROGRAM.md).

If there is ever a conflict between product-specific wording here and the platform-level architecture, use the platform architecture document to guide naming, boundaries, and future expansion decisions.

## Overview

The Operations Hub is the internal system of record for RunOnAuto and future products.

It owns the data.

Everything else integrates with it.

The marketing site, intake engine, future assistants, CRM adapters, booking providers, document systems, and future SaaS products should interact with the Operations Hub instead of owning their own disconnected state.

## Architecture

### Core layers

- Repositories
- Services
- AI Access Layer
- Admin modules
- Future product hooks

### Data ownership

The Operations Hub stores and organizes:

- companies
- contacts
- opportunities
- tasks
- activities
- roadmaps
- assessments
- consultant sessions

Lead intake is still captured separately, but new lead submissions are ingested into the Operations Hub through services so the hub becomes the operational source of truth.

## Repositories

Repository interfaces and local implementations live in:

- `lib/operations-hub/repositories.ts`
- `lib/operations-hub/storage.ts`
- `lib/operations-hub/types.ts`

### Repositories added

- `CompanyRepository`
- `ContactRepository`
- `OpportunityRepository`
- `TaskRepository`
- `ActivityRepository`
- `RoadmapRepository`
- `AssessmentRepository`
- `ConsultantSessionRepository`

### Development storage

Local development uses:

- `data/operations-hub.json`

This keeps the internal model isolated and replaceable later.

## Services

Operations Hub services live in `lib/operations-hub/services.ts`.

### Service examples

- `createCompany()`
- `updateCompany()`
- `createContact()`
- `createOpportunity()`
- `moveOpportunity()`
- `createTask()`
- `completeTask()`
- `recordActivity()`
- `getCompanySummary()`
- `getLeadSummary()`
- `getTimeline()`
- `getDashboardMetrics()`
- `ingestLeadIntoOperationsHub()`

### Service role

Services coordinate:

- repository access
- relationship management between entities
- timeline updates
- operational summaries

### Intelligence service boundary

RadiusLead and future intelligence-oriented products should not write directly to core Operations Hub repositories.

Instead, intelligence records should flow through dedicated intelligence services such as:

- `ingestRadiusLeadCandidate()`
- `attachVerifiedIdentity()`
- `addIntelligenceSignal()`
- `createReadinessPrediction()`
- `recordOutcomeFeedback()`
- `getCompanyIntelligenceSummary()`
- `createOpportunityFromPrediction()`

Those intelligence services may call approved Operations Hub services, but they should not allow external products to bypass platform boundaries and write directly into companies, opportunities, tasks, or activity storage.

## Shared Timeline

The shared timeline is the chronological backbone of the Operations Hub.

Current examples:

- Lead created
- Company created
- Contact created
- Assessment completed
- Consultant session finished
- Task created
- Opportunity created
- Opportunity moved
- Record reused
- Note appended
- Booking context generated

Future events should use the same `recordActivity()` service so all products and assistants feed one unified timeline.

Intelligence-originated events should also appear on the activity timeline through approved services rather than direct repository writes. This includes verified identity attachment, signal detection, readiness prediction, and outcome feedback recording.

## AI Access Layer

The AI Access Layer lives in `lib/ai-access/index.ts`.

### Core rule

The AI assistant must never access repositories directly.

It should only call AI access functions, which then use Operations Hub services.

### Current AI access functions

- `lookupCompany()`
- `lookupLead()`
- `summarizeCompany()`
- `recommendNextAction()`
- `appendConversation()`
- `createFollowUpTask()`
- `recordAssistantAction()`
- `getAssistantTimeline()`

## Admin Modules

Current Operations Hub pages:

- `/admin`
- `/admin/leads`
- `/admin/companies`
- `/admin/companies/[id]`
- `/admin/contacts`
- `/admin/contacts/[id]`
- `/admin/opportunities`
- `/admin/tasks`
- `/admin/activity`

These pages are intentionally development-only and must not be treated as production-ready admin surfaces.

## Future Integrations

Future product hook interfaces live in `lib/future-hooks/index.ts`.

### Current extension points

- `PeekopIntegrationHook`
- `RadiusLeadIntegrationHook`
- `CareerIQIntegrationHook`

These are interfaces only. No implementations are included in this phase.

## Migration Strategy

### Short term

- continue using local JSON storage for development
- keep the marketing site and intake engine feeding the hub through services

### Mid term

- replace local repositories with production repositories
- add authentication and authorization
- attach real CRM, booking, and notification integrations

### Long term

- make the Operations Hub the central platform for RunOnAuto and future products
- attach future assistants only through the AI Access Layer
- attach third-party systems only through adapters and services

## Security Roadmap

Before real deployment:

- add authentication to all `/admin` routes
- replace the temporary access-key cookie gate with real authentication
- add authorization and role checks
- review logging and redact sensitive data where needed
- ensure assistants cannot bypass the AI Access Layer
- ensure external providers never become the primary source of record
- add repository-level production persistence controls

## Current Admin Access Model

- `ADMIN_ACCESS_ENABLED=false`
  - admin pages remain development-open
  - the UI shows a warning
- `ADMIN_ACCESS_ENABLED=true`
  - `/admin/*` requires the temporary admin access flow
  - `/admin/access` accepts the access key
  - the server validates the key
  - access is stored in an HTTP-only cookie

This is intentionally a temporary hardening step, not a production authentication system.
