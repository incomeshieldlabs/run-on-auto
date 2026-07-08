import test from "node:test";
import assert from "node:assert/strict";
import { createIntelligenceEvent } from "@/lib/intelligence/events";
import { resetIntelligenceRepositories } from "@/lib/intelligence/repositories";
import {
  buildManualAttribution,
  createReadinessPrediction,
  getCompanyIntelligenceSummary,
  ingestRadiusLeadCandidate,
  recordOutcomeFeedback,
} from "@/lib/intelligence/services";
import { resetDemoData } from "@/lib/demo-data";

test("event envelope creation preserves type, confidence, and attribution", () => {
  const attribution = buildManualAttribution("tester", "manual verification");
  const event = createIntelligenceEvent({
    type: "intelligence.signal.detected",
    sourceProduct: "radiuslead",
    confidence: "verified",
    companyId: "company_123",
    payload: {
      signal: "verified_identity",
    },
    attribution,
  });

  assert.equal(event.type, "intelligence.signal.detected");
  assert.equal(event.confidence, "verified");
  assert.equal(event.attribution.sourceName, "tester");
  assert.ok(event.id);
  assert.ok(event.occurredAt);
});

test("RadiusLead candidate mapping ingests verified identity, signals, and prediction through services", async () => {
  await resetDemoData();

  const attribution = buildManualAttribution("radiuslead_seed", "seeded candidate");
  const result = await ingestRadiusLeadCandidate({
    candidate: {
      externalEntityId: "radiuslead_company_001",
      companyName: "Summit Advisory Partners",
      businessType: "Financial advisory firm",
      websiteUrl: "https://summitadvisory.example",
      primaryDomain: "summitadvisory.example",
      contactHints: [{ name: "Jordan Lane", roleHint: "Owner" }],
      attribution,
    },
    enrichment: {
      profile: {
        companyId: undefined,
        externalEntityId: "radiuslead_company_001",
        displayName: "Summit Advisory Partners",
        websiteUrl: "https://summitadvisory.example",
        bookingUrl: undefined,
        contactFlowSummary: "Website offers a contact form but no scheduler.",
        visibleTechnologyStack: ["WordPress"],
        reviewActivitySummary: "Reviews appear active but intake path is basic.",
        growthIndicators: ["multi-location advisory presence"],
        serviceCategoryChanges: [],
        onlineEngagementSignals: ["recent site updates"],
        automationGapIndicators: ["no visible booking path", "no guided intake"],
        sourceAttributions: [attribution],
      },
      registryIdentifiers: [
        {
          source: "manual",
          value: "ADV-001",
          label: "Internal validation id",
          attribution,
        },
      ],
      verifiedIdentityRecords: [
        {
          companyId: undefined,
          externalEntityId: "radiuslead_company_001",
          legalName: "Summit Advisory Partners LLC",
          confidence: "verified",
          source: "manual",
          identifiers: [
            {
              source: "manual",
              value: "ADV-001",
              label: "Internal validation id",
              attribution,
            },
          ],
          attribution,
        },
      ],
      intelligenceSignals: [
        {
          companyId: undefined,
          externalEntityId: "radiuslead_company_001",
          category: "booking_gap",
          label: "No online booking path detected",
          evidence: [
            {
              id: "evidence_1",
              evidenceType: "website_observation",
              summary: "Website has contact form but no scheduler link.",
              observedAt: new Date().toISOString(),
              attribution,
            },
          ],
          confidence: "high",
          recommendation: "Scheduling automation / AI appointment assistant",
          attribution,
        },
      ],
    },
    readiness: {
      prediction: {
        companyId: undefined,
        externalEntityId: "radiuslead_company_001",
        summary: "Strong external signs of manual intake and scheduling drag.",
        confidence: "high",
        predictedReadinessBand: "strong_readiness",
        recommendedActions: ["Validate intake flow", "Prioritize scheduling automation"],
        hypotheses: [
          {
            id: "hypothesis_1",
            category: "booking_gap",
            title: "Scheduling automation likely needed",
            summary: "No booking path was detected externally.",
            confidence: "high",
            recommendation: "Introduce scheduling automation or AI appointment assistant",
            validationStatus: "pending",
            evidenceIds: ["evidence_1"],
          },
        ],
        signalIds: [],
        attribution,
      },
      recommendedOpportunity: {
        title: "Summit Advisory Partners Intelligence Opportunity",
        priority: "high",
        summary: "RadiusLead identified likely scheduling and intake gaps for consultant validation.",
      },
    },
  });

  assert.equal(result.createdCompany, true);
  assert.equal(result.attachedIdentityIds.length, 1);
  assert.equal(result.signalIds.length, 1);
  assert.ok(result.predictionId);
  assert.ok(result.opportunityId);

  const summary = await getCompanyIntelligenceSummary(result.companyId);
  assert.ok(summary);
  assert.equal(summary?.snapshot.verifiedIdentities.length, 1);
  assert.equal(summary?.snapshot.signals[0]?.category, "booking_gap");
  assert.equal(summary?.snapshot.readinessPredictions[0]?.confidence, "high");
});

test("service boundary behavior keeps intelligence attached through services", async () => {
  await resetDemoData();
  resetIntelligenceRepositories();

  const attribution = buildManualAttribution("tester", "boundary check");
  const imported = await ingestRadiusLeadCandidate({
    candidate: {
      externalEntityId: "radiuslead_company_002",
      companyName: "North Ridge Dental",
      businessType: "Dental practice",
      primaryDomain: "northridgedental.example",
      contactHints: [],
      attribution,
    },
  });

  const prediction = await createReadinessPrediction({
    companyId: imported.companyId,
    prediction: {
      id: "prediction_manual",
      companyId: imported.companyId,
      externalEntityId: "radiuslead_company_002",
      summary: "Likely moderate readiness based on sparse but promising evidence.",
      confidence: "medium",
      predictedReadinessBand: "moderate_readiness",
      recommendedActions: ["Validate CRM discipline during discovery"],
      hypotheses: [],
      signalIds: [],
      createdAt: new Date().toISOString(),
      attribution,
    },
  });

  assert.equal(prediction.companyId, imported.companyId);
  const summary = await getCompanyIntelligenceSummary(imported.companyId);
  assert.ok(summary?.companySummary?.company.id);
  assert.equal(summary?.snapshot.readinessPredictions.length, 1);
});

test("readiness prediction structure and outcome feedback stay explainable", async () => {
  await resetDemoData();

  const attribution = buildManualAttribution("tester", "feedback check");
  const imported = await ingestRadiusLeadCandidate({
    candidate: {
      externalEntityId: "radiuslead_company_003",
      companyName: "Harbor Legal Intake",
      businessType: "Law firm",
      primaryDomain: "harborlegal.example",
      contactHints: [],
      attribution,
    },
    readiness: {
      prediction: {
        companyId: undefined,
        externalEntityId: "radiuslead_company_003",
        summary: "External signals suggest follow-up and intake coordination gaps.",
        confidence: "low",
        predictedReadinessBand: "early_opportunity",
        recommendedActions: ["Validate assumptions during consultant discovery"],
        hypotheses: [],
        signalIds: [],
        attribution,
      },
      recommendedOpportunity: {
        title: "Harbor Legal Intelligence Opportunity",
        priority: "normal",
        summary: "Low-confidence external hypothesis to validate before proposal work.",
      },
    },
  });

  const feedbackResult = await recordOutcomeFeedback({
    feedback: {
      id: "feedback_1",
      companyId: imported.companyId,
      predictionId: imported.predictionId,
      signalIds: [],
      outcomeType: "prediction_validated",
      summary: "Consultant discovery validated the external intake-gap signal.",
      recordedAt: new Date().toISOString(),
      attribution,
    },
  });

  assert.equal(feedbackResult.feedback.outcomeType, "prediction_validated");
  assert.ok(feedbackResult.learningRecord.learningSummary.includes("prediction_validated"));
});
