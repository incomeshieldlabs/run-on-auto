# Business Automation OS - Platform Architecture Document

**Platform Canon**

- Version: 1.0
- Status: Frozen
- Last Architectural Review: 2026-07

---
## 1. Platform Vision

Business Automation OS is a reusable platform for building AI-powered business operating systems.

It is not a single website, CRM, chatbot, or automation tool.

It is a modular platform that combines:

- AI consultants
- lead intake
- assessments
- operations management
- CRM-like records
- roadmaps
- tasks
- proposals
- workflows
- integrations
- client lifecycle management

RunOnAuto is the first deployment of this platform.

Future deployments may include Peekop, RadiusLead, CareerIQ, industry-specific automation systems, and client-specific business automation platforms.

---

## 2. Core Principle

The platform owns the business data.

External tools are integrations.

AI does not own the data.

CRMs do not own the data.

Booking tools do not own the data.

The Operations Hub is the system of record.

Everything else reads from or writes to it through controlled services.

---

## 3. Platform Layers

```text
Business Automation OS

|-- Public Experience Layer
|   |-- Website
|   |-- Landing Pages
|   |-- AI Consultant
|   |-- Assessments
|   `-- Booking Handoff
|
|-- Verified Identity Layer
|   |-- Registry-derived identity
|   |-- Authoritative source-backed records
|   `-- Public-record verification confidence
|
|-- Business Intelligence Layer
|   |-- Prospect intelligence
|   |-- Automation gap indicators
|   |-- Monitoring signals
|   `-- Readiness prediction signals
|
|-- Knowledge Engine
|   |-- Pattern learning
|   |-- Playbook library
|   |-- Outcome learning
|   `-- Institutional memory
|
|-- AI Layer
|   |-- Consultant Engine
|   |-- Assessment Engine
|   |-- Roadmap Engine
|   |-- Proposal Engine
|   |-- Support Assistant
|   `-- Reporting Assistant
|
|-- Operations Hub
|   |-- Companies
|   |-- Contacts
|   |-- Leads
|   |-- Opportunities
|   |-- Tasks
|   |-- Assessments
|   |-- Roadmaps
|   |-- Assistant Sessions
|   `-- Activity Timeline
|
|-- Automation Layer
|   |-- Intake Automations
|   |-- Follow-up Automations
|   |-- CRM Sync
|   |-- Booking Sync
|   |-- Notification Workflows
|   `-- Document/Proposal Workflows
|
|-- Integration Layer
|   |-- CRM Adapters
|   |-- Booking Providers
|   |-- Email Providers
|   |-- Slack/Teams Alerts
|   |-- Payment Providers
|   `-- Product Hooks
|
`-- Product Modules
    |-- RunOnAuto
    |-- Peekop
    |-- RadiusLead
    |-- CareerIQ
    `-- Future Products
```

---

## 4. Current Implementation State

RunOnAuto currently contains the first working version of the platform.

Implemented foundations include:

- premium public website
- AI Automation Consultant MVP
- structured contact intake
- readiness assessment
- booking handoff abstraction
- Operations Hub
- companies, contacts, leads, tasks, opportunities, activity timeline
- assistant session visibility
- AI-safe access layer
- repository pattern
- mock CRM/notification/booking adapters
- admin dashboard
- demo data support
- launch checklist and demo guide

The assistant is currently deterministic by design and can later be upgraded to use live model calls while preserving the same stage contract and Operations Hub boundaries.

Knowledge, registry intelligence, readiness prediction, and outcome learning strategy are defined in:

- [KNOWLEDGE_INTELLIGENCE_ARCHITECTURE.md](C:/Users/osila/Documents/Projects_Dec/run-on-auto/docs/platform/KNOWLEDGE_INTELLIGENCE_ARCHITECTURE.md)
- [KNOWLEDGE_ENGINE_ARCHITECTURE.md](C:/Users/osila/Documents/Projects_Dec/run-on-auto/docs/platform/KNOWLEDGE_ENGINE_ARCHITECTURE.md)
- [BUSINESS_AUTOMATION_OS_PLATFORM_ECONOMICS.md](C:/Users/osila/Documents/Projects_Dec/run-on-auto/docs/platform/BUSINESS_AUTOMATION_OS_PLATFORM_ECONOMICS.md)
- [BUSINESS_AUTOMATION_OS_VALIDATION_PROGRAM.md](C:/Users/osila/Documents/Projects_Dec/run-on-auto/docs/platform/BUSINESS_AUTOMATION_OS_VALIDATION_PROGRAM.md)

---

## 5. Operations Hub

The Operations Hub is the central system of record.

It stores:

- companies
- contacts
- leads
- opportunities
- tasks
- roadmaps
- assessments
- assistant sessions
- consultant sessions
- activity events

Its responsibility is to preserve business context across the full customer lifecycle.

Example lifecycle:

```text
Visitor
↓
AI Consultant
↓
Assessment
↓
Lead
↓
Company
↓
Opportunity
↓
Proposal
↓
Project
↓
Client
↓
Support
↓
Expansion
```

The Operations Hub should remain product-agnostic.

RunOnAuto is one product using it.

Future products should plug into it instead of creating isolated data systems.

---

## 6. AI Access Layer

The AI Access Layer is the boundary between assistants and business data.

AI must never access repositories or raw storage directly.

Allowed access should happen through controlled functions such as:

- lookupCompany()
- lookupLead()
- summarizeCompany()
- recommendNextAction()
- appendConversation()
- createFollowUpTask()
- recordAssistantAction()
- getAssistantTimeline()

This protects the platform from uncontrolled AI behavior.

AI can assist, summarize, recommend, and trigger approved actions, but it cannot bypass service boundaries.

---

## 7. Intelligence Thesis

RadiusLead is not merely a lead generation product.

Internally, it should be treated as the **Business Intelligence Engine** for Business Automation OS.

External product name:

- RadiusLead

Internal platform role:

- Business Intelligence Engine

Primary question it answers:

- "Who should we talk to, and why?"

Expanded questions:

- Who are they?
- Are they verified?
- How do they operate?
- What automation gaps likely exist?
- What changed recently?
- Is there an expansion or follow-up opportunity?

CareerIQ remains part of the long-term platform direction, but it should be treated as a later-stage **Talent Engine**, not an immediate priority.

Primary question for CareerIQ:

- "Who should do the work?"

---

## 8. AI Engines

The platform should eventually support multiple AI engines.

### Consultant Engine

Discovers business needs, identifies automation opportunities, produces readiness scores, and prepares booking handoff.

### Assessment Engine

Scores operational readiness using structured factors.

### Roadmap Engine

Creates phased automation plans:

- Immediate Wins
- Next Phase
- Growth Phase

### Proposal Engine

Generates proposals, statements of work, implementation plans, and timelines.

### Project Manager Agent

Turns accepted proposals into tasks, milestones, and internal execution plans.

### Support Assistant

Answers client questions and tracks post-launch support requests.

### Reporting Assistant

Summarizes pipeline, tasks, activity, opportunities, and client progress.

---

## 9. Product Modules

A product module is a specific deployment or business use case built on top of the platform.

Examples:

### RunOnAuto

AI automation consultancy front door.

### Peekop

Document visibility, signing events, commitment tracking, and signed-document activity.

### RadiusLead

External product for lead discovery, local business prospecting, outreach, and sales intelligence.

Internal platform role:

- Business Intelligence Engine

### CareerIQ

External product for career intelligence, job matching, resume workflows, and application tracking.

Internal platform role:

- Talent Engine

Each module should define:

- domain language
- workflows
- prompts
- data mappings
- integration rules
- UI surfaces
- automation events

But each module should reuse the same platform services where possible.

---

## 10. Industry Packs

Industry packs allow the platform to specialize without becoming separate software.

Examples:

- Mortgage Automation Pack
- Financial Advisor Automation Pack
- Insurance Automation Pack
- Legal Automation Pack
- Contractor Automation Pack
- Healthcare Automation Pack
- Real Estate Automation Pack

Each pack can contain:

- industry-specific prompts
- common workflows
- recommended automations
- intake questions
- readiness scoring adjustments
- proposal templates
- compliance notes
- example roadmaps

Industry packs should configure the platform, not fork it.

---

## 11. Event and Activity Model

Every important event should feed the shared timeline.

Examples:

- lead created
- assessment completed
- assistant session finished
- roadmap generated
- booking handoff prepared
- task created
- opportunity moved
- proposal generated
- document signed
- payment received
- project started
- support request opened

Future event examples:

```text
peekop.document.signed
radiuslead.lead.imported
careeriq.profile.updated
proposal.accepted
automation.project.started
```

This gives the platform one chronological memory across all modules.

---

## 12. Integration Strategy

External providers should be adapters, not foundations.

Supported adapter categories:

- CRM
- booking
- notifications
- email
- documents
- payments
- calendar
- analytics
- storage
- authentication

Examples:

```text
Operations Hub
↓
CRM Adapter
↓
HubSpot / GoHighLevel / Airtable
```

The Operations Hub remains the source of truth.

External CRMs can receive synchronized data, but they should not become the primary record system.

---

## 13. Data Ownership Strategy

The platform should own:

- lead data
- company records
- contact records
- assistant conversations
- assessments
- roadmaps
- proposals
- tasks
- timelines
- project history
- support history
- verified identity records
- intelligence signals
- outcome feedback

External tools may temporarily store copies or synced records.

But the platform must retain the master context.

---

## 14. Security Principles

Before production, the platform needs:

- real authentication
- role-based authorization
- protected admin routes
- protected export routes
- production database persistence
- secret isolation
- audit logging
- data retention policy
- AI tool permission rules
- server-only access to sensitive operations

The current access-key model is acceptable for local demo only.

It should not be treated as production authentication.

---

## 15. Database Direction

Local JSON is acceptable for development.

Production should move to a database such as:

- Supabase/Postgres
- managed Postgres
- another relational database

Recommended production entities:

- users
- organizations
- companies
- contacts
- leads
- opportunities
- tasks
- assessments
- roadmaps
- assistant_sessions
- activity_events
- documents
- proposals
- projects
- integrations
- verified_identities
- intelligence_signals
- outcome_feedback

Postgres is a strong fit because the platform is relationship-heavy and intelligence-heavy.

---

## 16. Signal Model And Automation Readiness Prediction

Automation readiness prediction should be treated as an explainable signal model, not magic AI.

The preferred structure is:

- Signal
- Evidence
- Confidence
- Recommendation

Example:

```text
Signal: No online booking path detected
Evidence: website has contact form but no scheduler link
Confidence: High
Recommendation: scheduling automation / AI appointment assistant
```

```text
Signal: No visible chatbot or intake assistant
Evidence: no chat widget or guided intake flow found
Confidence: Medium
Recommendation: AI receptionist or AI consultant intake
```

```text
Signal: Weak reporting visibility likely
Evidence: no CRM or reporting stack detected externally
Confidence: Low
Recommendation: validate during consultant discovery
```

Important rules:

- high-confidence external signals can guide outreach
- low-confidence signals must be validated during RunOnAuto consultant discovery
- the model should be validated against real companies before automation-heavy scoring is trusted

---

## 17. Platform Bridge Sequence

The recommended implementation order is:

### Bridge 1: RadiusLead -> Operations Hub

- verified company records
- enriched intelligence
- automation readiness signals
- opportunity creation

### Bridge 2: Operations Hub -> RunOnAuto Consultant

- assistant retrieves preloaded company intelligence
- consultant conversation starts informed
- discovery validates or corrects RadiusLead assumptions

### Bridge 3: RunOnAuto -> Peekop

- proposal generated
- document sent
- verified access and signature tracking
- signed event returns to Operations Hub
- opportunity moves forward

### Bridge 4: Outcome Learning Loop

- recommendations, wins, losses, signed proposals, implementation results, and expansion signals feed back into intelligence scoring

---

## 18. Outcome Learning Loop

The long-term learning loop should be:

```text
RadiusLead predicts automation opportunities
↓
RunOnAuto validates them through AI Consultant and assessment
↓
Proposal / Blueprint is generated
↓
Peekop delivers and tracks commitment
↓
Project outcome is recorded
↓
Operations Hub stores what converted and what worked
↓
RadiusLead improves signal interpretation over time
```

This should become a central platform concept.

---

## 19. Knowledge Engine

The Knowledge Engine is the learning system of Business Automation OS.

It is not an AI model.

It is not a database.

It is the platform's institutional memory.

The Operations Hub stores facts.

The Knowledge Engine derives meaning from those facts across products, recommendations, implementations, and outcomes.

Primary question:

- "What have we learned from everything we've ever done?"

The Business Intelligence Engine helps identify who to talk to and why.

The Knowledge Engine helps the platform retain what actually worked, what failed, what patterns repeated, and what should change next time.

---

## 20. Future Proposal Lifecycle

The platform should eventually support:

```text
AI Consultant
↓
Automation Roadmap
↓
Proposal
↓
Statement of Work
↓
Client Approval
↓
Project Created
↓
Tasks Generated
↓
Implementation
↓
Support
↓
Renewal / Upsell
```

This turns RunOnAuto from lead generation into a complete client operating system.

---

## 21. Future Client Workspace

The Client Workspace should allow clients to see:

- roadmap
- project status
- documents
- meetings
- tasks
- deliverables
- support requests
- automation performance
- quarterly review notes

This becomes the client-facing side of the Operations Hub.

---

## 22. Naming Strategy

Internal names should be reusable.

Avoid names that tie core engines to one product.

Recommended naming:

- Operations Hub
- Consultant Engine
- Assessment Engine
- Roadmap Engine
- Proposal Engine
- Document Engine
- Integration Layer
- Activity Timeline
- Product Module
- Industry Pack
- Business Intelligence Engine
- Knowledge Engine
- Talent Engine

Avoid:

- RunOnAuto CRM
- RunOnAuto Assistant Engine
- Mortgage-only Lead Scorer
- Insurance-only Proposal Tool

Reusable names preserve platform leverage.

---

## 23. Development Roadmap

### Phase 1: Current Foundation

Completed:

- public RunOnAuto site
- intake engine
- Operations Hub
- deterministic AI consultant
- admin dashboard
- demo support

### Phase 2: Production Readiness

Next:

- real authentication
- production database
- real booking URL
- notification delivery
- deployment pipeline
- security hardening

### Phase 3: Live AI Upgrade

Replace deterministic assistant responses with live model orchestration while preserving:

- stages
- scoring
- Operations Hub boundaries
- AI Access layer
- booking handoff

### Phase 4: Proposal Engine

Generate:

- automation blueprint
- proposal
- statement of work
- implementation plan
- project timeline

### Phase 5: Client Workspace

Expose selected project and roadmap data to clients.

### Phase 6: Platform Bridge Sequence

Connect the first three-engine loop:

- RadiusLead
- RunOnAuto
- Peekop

### Phase 7: Industry Packs

Add configurable vertical deployments.

### Phase 8: Talent Engine

Expand CareerIQ as the later-stage talent layer once the intelligence -> consultant -> document loop is established.

---

## 24. Strategic Advantage

The strategic advantage is compounding architecture.

Every new product strengthens the platform.

Every new assistant improves the AI layer.

Every new verified identity record strengthens intelligence confidence.

Every new project outcome improves signal interpretation.

Every new implementation outcome strengthens the Knowledge Engine.

Every new integration increases the value of the Operations Hub.

Instead of building isolated products, the platform becomes a reusable foundation for multiple businesses, industries, and automation use cases.

---

## 25. Platform Economics

The platform architecture and the business model should reinforce each other.

Business Automation OS compounds value through a repeatable loop:

- RadiusLead reduces uncertainty before outreach
- RunOnAuto converts intelligence into blueprints and implementation revenue
- Peekop secures commitments and formalizes execution
- the Operations Hub preserves the operational record
- the Knowledge Engine improves the next recommendation, proposal, and delivery pattern

In business terms:

- RunOnAuto is the primary consulting revenue engine
- Peekop is the execution and commitment revenue engine
- RadiusLead is the pipeline and intelligence revenue engine
- the future client workspace is the retention revenue engine

Internal engines such as the Operations Hub, Knowledge Engine, AI Access Layer, and Integration Layer should increase platform leverage without being treated as standalone products.

For the full product strategy, economic loop, and feature-admission rule, see [BUSINESS_AUTOMATION_OS_PLATFORM_ECONOMICS.md](C:/Users/osila/Documents/Projects_Dec/run-on-auto/docs/platform/BUSINESS_AUTOMATION_OS_PLATFORM_ECONOMICS.md).

---

## 26. Validation Posture

The platform has reached the point where the next constraint is not missing architecture.

The next constraint is validated customer evidence.

From this point forward:

- major architectural expansion should be deferred unless it validates an existing assumption
- engineering work should prioritize adoption friction, conversion, execution quality, retention, or knowledge quality
- architecture changes should be evidence-led rather than speculation-led

The founder execution guide and current validation sequence are defined in [BUSINESS_AUTOMATION_OS_VALIDATION_PROGRAM.md](C:/Users/osila/Documents/Projects_Dec/run-on-auto/docs/platform/BUSINESS_AUTOMATION_OS_VALIDATION_PROGRAM.md).

---

## 27. Final Architecture Principle

Business Automation OS should behave like an operating system for business execution.

The website is the front door.

The AI consultant is the receptionist.

The Operations Hub is the memory.

RadiusLead is the intelligence engine.

The Knowledge Engine is the learning system.

The automation layer is the workforce.

The proposal engine is the sales desk.

Peekop is the commitment and document layer.

The client workspace is the relationship layer.

The product modules are specialized applications.

The platform is the asset.
