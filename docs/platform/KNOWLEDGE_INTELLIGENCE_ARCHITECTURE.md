# Business Automation OS - Knowledge And Intelligence Architecture

**Platform Canon**

- Version: 1.0
- Status: Frozen
- Last Architectural Review: 2026-07

---

## Purpose

This document defines how Business Automation OS should think about verified identity, business intelligence, readiness prediction, confidence scoring, and outcome learning.

It exists to keep the platform's intelligence strategy explainable and controlled before any automation-heavy prediction or monitoring is implemented.

For the higher-level institutional learning system that sits above signals and outcomes, see [KNOWLEDGE_ENGINE_ARCHITECTURE.md](C:/Users/osila/Documents/Projects_Dec/run-on-auto/docs/platform/KNOWLEDGE_ENGINE_ARCHITECTURE.md).

RadiusLead is the main external product associated with this layer.

Internally, its platform role is:

- Business Intelligence Engine

Primary question:

- "Who should we talk to, and why?"

---

## Verified Identity Layer

The Verified Identity Layer should prioritize public-record and authoritative-source-backed identity records over generic scraped directories.

Preferred language:

- public-record verified
- authoritative source-backed
- registry-derived identity
- stronger identity confidence than scraped-only lead lists

Preferred source categories may include:

- NPI
- NIPR
- DOT
- FINRA
- other regulated or public registry sources where appropriate

These sources should be treated as verification-grade records, not casual directories.

This document does not claim legal or compliance guarantees.

---

## Business Intelligence Layer

The Business Intelligence Layer sits on top of verified identity and enrichment data.

It should organize enrichment into categories such as:

- website presence
- booking availability
- contact flow
- response paths
- visible technology stack
- review activity
- location changes
- hiring or growth indicators
- service or category changes
- online engagement signals
- automation gap indicators

The goal is not just to know that a company exists.

The goal is to understand how it appears to operate and where practical automation opportunities may exist.

---

## Signal Model

The intelligence model should start as an explainable signal framework.

Core structure:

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

This keeps recommendations explainable rather than treating the system as opaque prediction magic.

Typed contract names now defined in code:

- `VerifiedIdentityRecord`
- `RegistrySource`
- `RegistryIdentifier`
- `BusinessIntelligenceProfile`
- `IntelligenceSignal`
- `SignalEvidence`
- `SignalConfidence`
- `AutomationGapHypothesis`
- `AutomationReadinessPrediction`
- `IntelligenceSnapshot`
- `IntelligenceSourceAttribution`
- `MonitoringSignal`
- `OutcomeFeedback`
- `OutcomeLearningRecord`

---

## Automation Readiness Prediction

Automation readiness prediction should be described as a signal model, not magic AI.

Key principles:

- high-confidence external signals can guide outreach
- medium-confidence signals can shape discovery questions
- low-confidence signals must be validated during RunOnAuto consultant discovery
- readiness prediction should improve over time only after it is validated against real companies and real outcomes

The model should begin conservative and transparent.

---

## Confidence Scoring

Confidence should reflect the quality of evidence, not the optimism of the recommendation.

Example tiers:

- High confidence
  - supported by direct public evidence
  - supported by authoritative source-backed identity
  - clear visible absence or presence of a workflow element
- Medium confidence
  - multiple indirect indicators
  - partial visibility into operations
  - plausible but not fully verified automation gap
- Low confidence
  - incomplete external visibility
  - inferred need that requires consultant validation

Confidence scores should guide how aggressively the platform acts on a recommendation.

---

## Continuous Monitoring

In the long term, the intelligence layer may monitor changes such as:

- booking path added or removed
- website changed
- reviews increased or slowed
- location changed
- category or service offering changed
- visible hiring or growth signal appeared
- contact flow changed

This document does not implement monitoring jobs.

It only defines the architectural direction.

---

## Outcome Learning Loop

The closed-loop learning system should be:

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

This loop is one of the most important long-term platform advantages.

It connects intelligence, consultant validation, commitment tracking, and real outcomes.

Typed event names now defined in code:

- `intelligence.identity.verified`
- `intelligence.profile.enriched`
- `intelligence.signal.detected`
- `intelligence.readiness.predicted`
- `intelligence.monitoring.change_detected`
- `intelligence.outcome.feedback_recorded`
- `radiuslead.company.discovered`
- `radiuslead.company.enriched`
- `radiuslead.opportunity.recommended`

---

## Knowledge Graph Direction

The platform should eventually move toward a knowledge graph or relationship-rich intelligence model across:

- companies
- contacts
- identities
- opportunities
- intelligence signals
- recommendations
- proposals
- outcomes
- expansion signals

This should remain explainable and entity-linked rather than becoming an opaque scoring black box.

---

## Registry Source Strategy

Initial identity confidence should prefer:

- public-record verified sources
- regulated registries where appropriate
- authoritative source-backed references

LinkedIn should not be part of the initial acquisition strategy due to scraping and compliance risk.

The first phase should avoid dependence on scraped-only social or profile networks when stronger registry-derived identity is available.

---

## Compliance And Data Use Notes

This architecture intentionally avoids overclaiming.

Important guardrails:

- do not claim legal or compliance guarantees
- do not position registry data as a substitute for legal review
- do not claim that scraped-only directories produce verified identity
- do not treat external automation-readiness signals as final truth
- validate lower-confidence recommendations during consultant discovery

This document also does not recommend implementing LinkedIn scraping.

---

## Implementation Roadmap

### Stage 1

- define verified identity model
- define intelligence signal model
- define confidence structure
- store intelligence records in the Operations Hub

### Stage 2

- bridge RadiusLead into the Operations Hub
- preload intelligence into RunOnAuto consultant discovery
- track whether consultant discovery validates or corrects the prediction

### Stage 3

- connect proposal and signed-document outcomes through Peekop
- store wins, losses, proposal acceptance, and implementation results
- begin feedback-driven signal refinement

### Stage 4

- add continuous monitoring where justified
- expand into stronger cross-module intelligence patterns
- revisit more advanced learning only after sufficient outcome data exists
