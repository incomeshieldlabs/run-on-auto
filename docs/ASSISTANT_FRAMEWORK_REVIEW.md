# RunOnAuto Assistant Framework Review

## Scope

This review examines assistant-related patterns from:

- `C:\Users\osila\Documents\Projects_Dec\income-shield-labs-v3-clean`

The goal is not to port ISL into RunOnAuto. The goal is to extract reusable assistant-engine patterns, isolate insurance-specific assumptions, and define how a future RunOnAuto assistant should fit the existing Operations Hub and AI Access Layer.

## ISL Files Reviewed

### Assistant and prompt layer

- `src/lib/ai/prompts.ts`
- `src/lib/ai/helper-knowledge.ts`
- `frontend_ui/src/api/helper.ts`
- `frontend_ui/src/types/helper.ts`
- `frontend_ui/src/contexts/SideHelperContext.tsx`

### Agent runtime and event layer

- `agent_runtime/app/runtime/agents/inbound_lead_agent.py`
- `agent_runtime/app/runtime/agents/calendar_booking_agent.py`
- `agent_runtime/app/events/schemas.py`
- `agent_runtime/app/events/catalog.py`
- `agent_runtime/app/events/bus.py`
- `agent_runtime/app/api/events.py`
- `agent_runtime/app/services/booking_policy.py`

### Lead workflow and booking

- `src/hooks/use-lead-actions.ts`
- `src/lib/leads/transitions.ts`
- `src/app/api/booking/request/route.ts`
- `src/app/booking/[id]/page.tsx`
- `src/app/booking/[id]/booking-fallback.tsx`

### Scoring and qualification

- `src/skills/lead-priority-scorer/SKILL.md`
- `src/skills/financial-readiness-scorer/SKILL.md`

## Current RunOnAuto Boundaries Reviewed

- `lib/ai-access/index.ts`
- `lib/operations-hub/services.ts`
- `lib/operations-hub/repositories.ts`
- `lib/operations-hub/types.ts`
- `docs/OPERATIONS_HUB.md`
- `docs/INTAKE_ENGINE.md`

## Executive Summary

ISL contains two different assistant-adjacent patterns:

1. A frontend side-helper chat shell with page context, message history, offline fallback, and follow-up suggestions.
2. A backend event-driven agent runtime that reacts to canonical events and proposes actions.

The strongest reusable ideas are:

- context-aware conversation scaffolding
- explicit assistant message types and history handling
- page/entity context injection
- event-driven automation boundaries
- booking fallback logic
- strongly typed event names and payload validation
- deterministic scoring frameworks with visible factor breakdowns

The least reusable parts are:

- insurance sales language
- product-fit funnels designed to end at one insurance recommendation
- risk framing around income protection and IUL benefits
- community/ethnicity-specific outreach logic
- advisor/prospect terminology and consultation assumptions
- lead urgency logic tied to quiz completion and product buying intent

RunOnAuto should borrow the structure, not the domain behavior.

## What Worked Well In ISL

### 1. Clear separation between helper UI and backend runtime

ISL does not force one assistant architecture to do everything.

- The side helper handles conversational UX.
- The runtime agents handle automation reactions.

This separation is useful for RunOnAuto too. A future "AI Automation Consultant" should have:

- a conversational assistant shell
- a separate service/action layer for operational side effects

### 2. Context-aware prompts

ISL’s helper model receives:

- page context
- optional entity context
- recent conversation history
- user preference hints like tone and response length

This is a good reusable pattern because it:

- keeps prompts smaller than dumping all app state
- makes replies situational
- supports quick actions and page-specific answers

### 3. Typed message model and conversation persistence

`frontend_ui/src/types/helper.ts` and `SideHelperContext.tsx` show a practical baseline:

- role-based messages
- timestamps
- loading placeholders
- error states
- suggested follow-ups
- lightweight persistence

This is reusable as a frontend pattern, though RunOnAuto should not treat browser localStorage as the source of record for important assistant interactions.

### 4. Graceful offline and error fallback

ISL handles:

- offline mode
- friendly errors
- loading placeholders
- fallback FAQ responses

This is useful for RunOnAuto because consultative flows need confidence-building behavior when AI or network calls fail.

### 5. Canonical event model

The ISL runtime has a strong idea worth keeping:

- canonical event names
- validated event envelopes
- subscriber resolution
- execution scheduling off events rather than direct tight coupling

RunOnAuto already has a shared activity timeline and Operations Hub. A future assistant should fit this same pattern by publishing or recording standardized assistant events through the hub, not by writing ad hoc records all over the app.

### 6. Action proposal pattern

The runtime agents return proposed actions rather than directly mutating everything in-line.

That is a healthy pattern because it makes:

- behavior inspectable
- testing easier
- future approvals possible
- side effects more centralized

RunOnAuto should keep that spirit even if the first implementation is simpler.

### 7. Booking fallback hierarchy

ISL’s booking flow does something pragmatic:

- use external booking if configured
- otherwise fall back to an internal request flow
- record the attempt so the system can still see what happened

That pattern translates well to RunOnAuto.

## What Is Insurance-Specific In ISL

These should not be reused except as examples of configuration shape.

### 1. Prompt language

`src/lib/ai/prompts.ts` is highly insurance-specific:

- advisor persona
- income protection positioning
- IUL framing
- community outreach language
- channel gating based on outreach consent
- smart-invite links

This is not a generic assistant engine. It is insurance outreach logic.

### 2. Knowledge base content

`src/lib/ai/helper-knowledge.ts` is built around:

- sequences
- signals
- pipeline stages
- consultations
- quiz outcomes
- conversion metrics for advisors

The pattern is good. The content is not reusable.

### 3. Qualification and scoring

The scoring examples are tightly tied to ISL’s business:

- `lead-priority-scorer` focuses on buying-intent timing
- `financial-readiness-scorer` is explicitly a product-fit funnel for IUL

RunOnAuto should not reuse:

- score thresholds
- urgency guidance
- recommendation text
- benefit mapping
- the assumption that one product is always the answer

### 4. Event taxonomy

The event system is solid, but many event names are product-specific:

- `lead.voice_call.started`
- `sequence.enrolled`
- `content.generated`
- consultation and content workflows shaped around advisor operations

RunOnAuto needs its own event vocabulary centered on operations consulting, intake, roadmap creation, and booking handoff.

### 5. Lead entity assumptions

ISL assumes a sales/advisor funnel:

- prospect
- advisor
- consultation
- quote
- conversion

RunOnAuto is closer to:

- company
- contact
- lead
- automation assessment
- consultant session
- opportunity
- roadmap
- follow-up task

## What Should Become A Generic Assistant Engine

These are the reusable engine-level ideas that can be abstracted.

### Frontend assistant shell

- typed message schema
- loading/error message states
- contextual quick actions
- conversation export
- page/entity context injection
- suggested follow-up prompts
- graceful offline fallback

### Conversation contract

- request shape: message, context, history, preferences
- response shape: reply, suggested actions, tokens used, optional structured output

### Assistant orchestration contract

- stage-based conversation flow
- tool-call boundaries
- fallback response policy
- escalation rules
- activity logging hooks

### Event and action model

- canonical assistant event names
- typed event envelope
- proposed action model
- action execution through services, not direct storage access

### Scoring framework

- explicit factor breakdown
- conservative ranges
- human-readable rationale
- recommended next actions

The framework should be domain-agnostic. The scoring factors and recommendations should come from RunOnAuto config and services.

## What Should Become RunOnAuto-Specific Configuration

### Domain configuration

- business types
- tool categories
- manual bottleneck categories
- scheduling maturity categories
- reporting visibility levels
- solution slug catalog
- automation-readiness scoring weights

### Prompt configuration

- assistant persona: "AI Automation Consultant"
- outcome language
- privacy language
- escalation thresholds
- allowed answer style
- booking handoff wording

### Tool policy

- allowed AI Access functions
- blocked data classes
- what requires user confirmation
- what triggers follow-up task creation

### Knowledge packs

- Operations Hub glossary
- RunOnAuto service catalog
- common automation patterns by industry
- safe language for ROI and recommendations

## What Should Not Be Reused

### 1. Blind localStorage persistence for assistant truth

ISL stores the helper conversation in browser localStorage. That is acceptable for a side helper, but not enough for RunOnAuto’s consultant assistant because:

- assistant conversations should be visible internally
- conversations should feed the Operations Hub timeline
- booking handoff and lead context should survive devices/sessions

Use local UI state for responsiveness if desired, but the durable record should live through Operations Hub-safe services.

### 2. Insurance funnel scores and scripts

Do not reuse:

- income shock scoring
- IUL product-fit mapping
- community-based insurance outreach templates
- advisor conversion heuristics

### 3. Direct data assumptions from sales funnel entities

RunOnAuto should not inherit:

- advisor/prospect naming
- quote-centric pipelines
- consultation-first opportunity flow

### 4. Direct repository or database access from assistant code

Even if ISL mixes runtime actions with data systems elsewhere, RunOnAuto should keep the stronger rule:

- assistants use AI Access only
- services mediate side effects
- repositories stay behind service boundaries

## Recommended RunOnAuto Assistant Architecture

### Core model

1. Assistant UI
2. Assistant orchestration endpoint
3. AI Access Layer
4. Operations Hub services
5. Shared activity timeline
6. Booking provider abstraction

### Rule

The assistant must never access repositories directly.

It should only call:

- `lookupCompany()`
- `lookupLead()`
- `summarizeCompany()`
- `recommendNextAction()`
- `appendConversation()`
- `createFollowUpTask()`
- `recordAssistantAction()`
- `getAssistantTimeline()`

### Data it should never access directly

- repository instances
- raw JSON persistence files
- env secrets
- admin access keys
- private provider credentials
- any future CRM adapter secrets

## Recommended Event Model For RunOnAuto Assistant

The assistant should eventually record standardized events such as:

- `assistant.session.started`
- `assistant.stage.changed`
- `assistant.lead.updated`
- `assistant.readiness.scored`
- `assistant.roadmap.generated`
- `assistant.follow_up.created`
- `assistant.booking.handoff.prepared`
- `assistant.escalation.requested`

These do not need full implementation yet, but the spec should anticipate them.

## Risks To Plan Around

### 1. Over-scoping the first version

ISL mixes chat help, lead automation, booking, scoring, outreach, and event runtime. RunOnAuto should not launch with all of that at once.

### 2. Giving the assistant too much authority

If the assistant can create tasks, update lead context, and prepare handoffs, it needs clear rules for when to act automatically versus when to ask for confirmation.

### 3. Treating generated recommendations as deterministic truth

Automation consulting is advisory. Recommendations should be:

- conservative
- explainable
- framed as suggested next steps
- tied to disclosed inputs

### 4. Hidden data access

The assistant must not become a backdoor around the Operations Hub architecture.

### 5. Weak admin visibility

If assistant conversations are only client-side, internal teams lose:

- auditability
- follow-up context
- quality review
- handoff continuity

## Recommended Extraction Strategy

### Reuse now

- typed conversation model
- stage-based assistant contract
- context-aware request format
- fallback/error handling ideas
- event-driven side-effect mindset
- booking fallback pattern

### Rebuild for RunOnAuto

- prompts
- knowledge base
- lead scoring
- roadmap generation
- tool policy
- admin visibility model
- Operations Hub connection points

### Defer

- full event execution runtime
- autonomous background agents
- advanced analytics
- multi-provider orchestration beyond current abstractions

## Conclusion

ISL provides a useful reference for assistant structure, but not a reusable business brain.

The right takeaway is:

- reuse the scaffolding
- replace the domain logic
- keep RunOnAuto’s Operations Hub as the system of record
- enforce AI Access as the only assistant entry point into business data

That produces a safer and more maintainable "AI Automation Consultant" than copying the ISL assistant directly.
