import { appendConversation, createFollowUpTask, recordAssistantAction } from "@/lib/ai-access";
import { AssistantSession } from "@/lib/assistant/types";
import { buildBookingContext } from "@/lib/booking";
import { createConsultantLead } from "@/lib/lead-factory";
import { leadRepository } from "@/lib/persistence/leads-repository";
import { ingestLeadIntoOperationsHub } from "@/lib/operations-hub/services";

function buildAssistantRoadmapSummary(session: AssistantSession) {
  const output = session.structuredOutput;
  if (!output?.roadmap || !output.readinessScore) return null;

  return [
    `Assistant session for ${session.collectedData.companyName ?? "unknown company"}.`,
    `Readiness score: ${output.readinessScore.score}/100 (${output.readinessScore.band}).`,
    `Priority: ${output.readinessScore.implementationPriority}.`,
    `Recommended solutions: ${(output.recommendedSolutionSlugs ?? []).join(", ") || "workflow-automation"}.`,
    `Roadmap summary: ${output.roadmap.summary}`,
  ].join(" ");
}

export async function materializeAssistantLead(session: AssistantSession) {
  if (session.leadId || !session.structuredOutput?.roadmap) {
    return {
      leadId: session.leadId,
      companyId: session.companyId,
      bookingContext: session.structuredOutput?.bookingHandoff?.bookingContext,
    };
  }

  const lead = createConsultantLead({
    businessType: session.collectedData.businessType ?? "Growing business",
    companyName: session.collectedData.companyName ?? "Unknown company",
    currentTools: session.collectedData.currentTools,
    topOperationalProblem:
      session.collectedData.biggestManualBottleneck ?? "Operational friction review",
    leadCustomerProcess:
      session.collectedData.leadCustomerProcess ??
      "Lead and client workflow details were gathered through the AI Automation Consultant.",
    desiredOutcome: session.collectedData.desiredOutcome ?? "cleaner operations",
    contact: {
      name: session.collectedData.contactName ?? "Unknown contact",
      email: session.collectedData.contactEmail ?? "unknown@example.com",
    },
  });

  const savedLead = await leadRepository.saveLead(lead);
  const ingestion = await ingestLeadIntoOperationsHub(savedLead);
  const bookingContext = buildBookingContext({
    leadId: savedLead.id,
    sessionId: session.id,
    companyId: ingestion.company.id,
    contactName: savedLead.contact.name,
    contactEmail: savedLead.contact.email,
    companyName: savedLead.businessProfile.companyName,
    source: "/contact/ai-consultant",
    readinessScore: savedLead.leadScore.readinessScore,
    recommendedSolutions: savedLead.recommendedSolutionSlugs,
    auditAgenda: [
      "Review the AI consultant findings and readiness score.",
      "Confirm the highest-value workflow to automate first.",
      "Align on systems, reporting, and implementation next steps.",
    ],
  });

  const summary = buildAssistantRoadmapSummary(session);
  if (ingestion.company.id && summary) {
    await appendConversation(ingestion.company.id, summary);
    await recordAssistantAction(
      ingestion.company.id,
      `AI Automation Consultant prepared a booking handoff for ${savedLead.contact.name}.`,
    );
    await createFollowUpTask(
      ingestion.company.id,
      `Review AI Automation Consultant roadmap for ${savedLead.businessProfile.companyName}`,
    );
  }

  return {
    leadId: savedLead.id,
    companyId: ingestion.company.id,
    bookingContext,
  };
}
