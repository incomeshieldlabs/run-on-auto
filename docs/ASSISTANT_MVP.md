# RunOnAuto Assistant MVP

## Source Of Truth

This MVP document describes the current RunOnAuto assistant implementation inside the larger platform direction defined in [BUSINESS_AUTOMATION_OS_ARCHITECTURE.md](C:/Users/osila/Documents/Projects_Dec/run-on-auto/docs/platform/BUSINESS_AUTOMATION_OS_ARCHITECTURE.md).

Knowledge, registry intelligence, readiness prediction, and outcome learning strategy are defined in [KNOWLEDGE_INTELLIGENCE_ARCHITECTURE.md](C:/Users/osila/Documents/Projects_Dec/run-on-auto/docs/platform/KNOWLEDGE_INTELLIGENCE_ARCHITECTURE.md).

The broader institutional learning system is defined in [KNOWLEDGE_ENGINE_ARCHITECTURE.md](C:/Users/osila/Documents/Projects_Dec/run-on-auto/docs/platform/KNOWLEDGE_ENGINE_ARCHITECTURE.md).

That platform document should remain the reference for:

- AI Access Layer boundaries
- Operations Hub data ownership
- reusable engine naming
- future module and industry-pack expansion
- the path from deterministic assistant behavior to live model orchestration

Use this document for the current shipped assistant contract and the platform architecture document for strategic guardrails.

## Overview

This MVP implements the first working version of the RunOnAuto AI Automation Consultant.

It is intentionally deterministic.

It does not use a live model API yet.

The assistant is staged and consultative by design, which keeps the workflow explainable and aligned with the existing Operations Hub and AI Access boundaries.

## Routes

### Public

- `/contact/ai-consultant`
- `POST /api/assistant/turn`

### Admin

- `/admin/assistant-sessions`

## Core Files

### Types and persistence

- `lib/assistant/types.ts`
- `lib/assistant/session-repository.ts`

### Engine and integration

- `lib/assistant/engine.ts`
- `lib/assistant/integration.ts`

### API

- `app/api/assistant/turn/route.ts`

### UI

- `components/assistant/assistant-shell.tsx`
- `components/assistant/message-list.tsx`
- `components/assistant/suggested-replies.tsx`
- `components/assistant/readiness-output.tsx`
- `components/assistant/roadmap-output.tsx`
- `app/contact/ai-consultant/page.tsx`

## Stages

The assistant advances through these stages:

- `introduction`
- `business_profile`
- `current_systems`
- `operational_friction`
- `readiness_qualification`
- `recommendation`
- `handoff`

### Stage behavior

#### `introduction`

- explains what the assistant is
- sets expectations
- starts the structured review

#### `business_profile`

- captures business type
- company name
- team size
- contact name
- contact email

#### `current_systems`

- captures tools
- lead/customer process
- CRM or process maturity

#### `operational_friction`

- captures biggest manual bottleneck
- lead response speed
- scheduling process

#### `readiness_qualification`

- captures reporting visibility
- desired outcome

#### `recommendation`

- calculates readiness score
- recommends solution slugs
- generates roadmap

#### `handoff`

- prepares booking handoff
- materializes lead and Operations Hub context
- creates a follow-up task when company context exists

## Request / Response Contract

### Request

`AssistantTurnRequest`

- `sessionId?: string`
- `message?: string`
- `stage?: AssistantStage`
- `companyId?: string`

### Response

`AssistantTurnResponse`

- `sessionId: string`
- `stage: AssistantStage`
- `assistantMessage: AssistantMessage`
- `suggestedReplies: string[]`
- `structuredOutput?: AssistantStructuredOutput`
- `session: AssistantSession`
- `error?: string`

## Session Model

The assistant stores deterministic session state in:

- `data/assistant-sessions.json`

Each session includes:

- current stage
- message history
- collected discovery data
- suggested replies
- optional structured output
- optional linked lead/company IDs
- summary text for admin visibility

## Deterministic Scoring Logic

The MVP uses a conservative readiness score with five factors:

- workflow repetition
- lead response friction
- tool fragmentation
- scheduling maturity gap
- reporting visibility gap

Each factor contributes up to 20 points.

### Score bands

- `0-29`: Early Opportunity
- `30-54`: Moderate Readiness
- `55-74`: Strong Readiness
- `75-100`: High Readiness

### Output

The assistant returns:

- score
- band
- implementation priority
- estimated monthly hours saved range
- factor breakdown
- rationale lines

## Recommendations and Roadmap

The MVP uses existing RunOnAuto helpers where possible:

- `inferRecommendedSolutions()`
- `buildConsultantRoadmap()`

This keeps the consultant output aligned with the existing lead-intake and roadmap language instead of creating a separate recommendation system.

## Operations Hub Integration

The public assistant does not write into company-linked Operations Hub activity immediately.

It waits until the handoff stage when enough identifying information exists.

At handoff:

1. The session is converted into a consultant lead using existing lead factory logic.
2. The lead is stored through the existing lead repository.
3. The lead is ingested into the Operations Hub.
4. The assistant appends a conversation summary and records assistant activity through AI Access functions.
5. A follow-up task is created for internal review.

## AI Access Boundaries

The assistant remains bounded by the approved AI Access functions for company-linked side effects:

- `appendConversation()`
- `createFollowUpTask()`
- `recordAssistantAction()`

The broader AI Access layer still exposes:

- `lookupCompany()`
- `lookupLead()`
- `summarizeCompany()`
- `recommendNextAction()`
- `getAssistantTimeline()`

### Important rule

The assistant does not access Operations Hub repositories directly from the assistant orchestration path.

Lead materialization is handled through existing lead creation and ingestion services.

## Booking Handoff

The assistant returns:

- recap
- readiness score
- recommended solutions
- suggested audit agenda
- booking CTA and booking context

The booking link uses the existing booking abstraction and preserves prefill data where available.

## Admin Visibility

The MVP adds:

- `/admin/assistant-sessions`
- assistant session summary section on company detail
- assistant session summary section on lead detail

Assistant-created follow-up tasks continue to flow into:

- `/admin/tasks`

Assistant activity notes continue to flow into:

- `/admin/activity`

## Fallback Behavior

If the endpoint fails:

- the current draft stays in localStorage
- the prior message history stays in localStorage
- the UI shows a graceful error
- the UI offers links to:
  - manual assessment
  - contact form
  - free automation audit path

## What Is Deterministic Right Now

- stage progression
- field capture order
- field validation
- readiness scoring
- recommendation mapping
- roadmap generation
- booking handoff preparation

## What Is Not Yet Implemented

- live model-generated responses
- dynamic summarization
- free-form tool selection
- autonomous background execution
- dedicated assistant analytics
- advanced session review controls

## Future Live AI Integration Plan

### Phase 1

- keep the current request/response/session contract
- replace deterministic reply generation with model-generated stage-aware responses
- preserve deterministic scoring and handoff rules

### Phase 2

- allow bounded tool usage across the approved AI Access functions
- let the model ask better follow-up questions within the current stage

### Phase 3

- add richer admin observability
- add evaluation of recommendation quality
- add per-industry prompt tuning

## Design Principle

This MVP is meant to prove the interaction pattern safely.

It is a staged automation consultant layered on top of RunOnAuto’s current architecture, not a generic chatbot and not an autonomous agent runtime.
