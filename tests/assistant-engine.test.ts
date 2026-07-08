import test from "node:test";
import assert from "node:assert/strict";
import { resetDemoData } from "@/lib/demo-data";
import { initializeAssistantSession, processAssistantTurn } from "@/lib/assistant/engine";

test("assistant progresses from introduction to booking handoff", async () => {
  await resetDemoData();

  const { response: initialResponse } = await initializeAssistantSession();
  assert.equal(initialResponse.stage, "introduction");

  let turn = await processAssistantTurn({
    session: initialResponse.session,
    message: "Start My Automation Review",
  });
  assert.equal(turn.stage, "business_profile");

  const answers = [
    "Law firm",
    "NorthPeak Legal",
    "6-15",
    "Avery Cole",
    "avery@northpeaklegal.com",
    "Microsoft 365, Airtable, Calendly",
    "New matters arrive by email and referrals, then our team manually re-enters details and coordinates meetings.",
    "Partially standardized",
    "manual onboarding and paperwork",
    "Same day",
    "A booking tool with manual follow-up",
    "Some dashboards, low confidence",
    "cleaner operations",
  ];

  for (const answer of answers) {
    turn = await processAssistantTurn({
      session: turn.session,
      message: answer,
    });
  }

  assert.equal(turn.stage, "recommendation");
  assert.ok("structuredOutput" in turn);
  if (!("structuredOutput" in turn) || !turn.structuredOutput?.readinessScore || !turn.structuredOutput.roadmap) {
    throw new Error("Recommendation stage should include structured output.");
  }
  assert.ok(turn.structuredOutput.readinessScore.score);
  assert.ok(turn.structuredOutput.roadmap.summary);

  turn = await processAssistantTurn({
    session: turn.session,
    message: "Prepare My Audit Handoff",
  });

  assert.equal(turn.stage, "handoff");
  assert.equal(turn.session.status, "completed");
  assert.ok("structuredOutput" in turn);
  if (!("structuredOutput" in turn) || !turn.structuredOutput?.bookingHandoff) {
    throw new Error("Handoff stage should include booking context.");
  }
  assert.ok(turn.structuredOutput.bookingHandoff.bookingContext.bookingUrl);
});
