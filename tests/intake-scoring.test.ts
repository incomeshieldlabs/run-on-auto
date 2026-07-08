import test from "node:test";
import assert from "node:assert/strict";
import {
  determineFollowUpPriority,
  inferRecommendedSolutions,
  scoreAssessmentLead,
} from "@/lib/intake-scoring";

test("assessment scoring stays conservative but prioritizes higher-friction operations", () => {
  const result = scoreAssessmentLead({
    businessType: "Mortgage broker",
    teamSize: "16-50",
    currentTools: ["HubSpot", "Google Workspace"],
    biggestManualBottleneck: "slow lead follow-up",
    leadResponseSpeed: "More than 24 hours",
    schedulingProcess: "Mixed manual and calendar links",
    crmProcessMaturity: "Mostly manual",
    reportingVisibility: "Mostly manual and delayed",
    monthlyLeadVolume: "101-300",
    companyName: "Redwood Mortgage Partners",
    contact: {
      name: "Marcus Reed",
      email: "marcus@redwoodmortgage.com",
    },
  });

  assert.equal(result.implementationPriority, "High");
  assert.ok(result.readinessScore >= 78);
  assert.ok(result.estimatedMonthlyHoursSavedRange.high > result.estimatedMonthlyHoursSavedRange.low);
  assert.equal(determineFollowUpPriority(result), "urgent");
});

test("recommended solutions reflect bottlenecks, outcome, and stack signals", () => {
  const solutions = inferRecommendedSolutions({
    biggestManualBottleneck: "slow lead follow-up",
    desiredOutcome: "better reporting",
    currentTools: ["Microsoft 365"],
    leadResponseSpeed: "More than 24 hours",
    reportingVisibility: "Mostly manual and delayed",
  });

  assert.ok(solutions.includes("ai-follow-up-automation"));
  assert.ok(solutions.includes("business-reporting"));
  assert.ok(solutions.includes("ai-lead-capture"));
});
