import path from "node:path";
import { createAssessmentLead, createConsultantLead, createContactLead } from "@/lib/lead-factory";
import { appEnv } from "@/lib/env";
import { safeWriteJson } from "@/lib/persistence/safe-json";
import { leadRepository } from "@/lib/persistence/leads-repository";
import { readOperationsHubStorage, writeOperationsHubStorage } from "@/lib/operations-hub/storage";
import {
  appendNote,
  createTask,
  ingestLeadIntoOperationsHub,
} from "@/lib/operations-hub/services";
import { assistantSessionRepository } from "@/lib/assistant/session-repository";
import { AssistantSession } from "@/lib/assistant/types";
import { resetIntelligenceRepositories } from "@/lib/intelligence/repositories";

const dataDir = path.join(process.cwd(), "data");
const leadsPath = path.join(dataDir, "leads.json");
const assistantSessionsPath = path.join(dataDir, "assistant-sessions.json");

function now() {
  return new Date().toISOString();
}

function makeId(prefix: string) {
  return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}

export async function resetDemoData() {
  resetIntelligenceRepositories();
  await safeWriteJson(leadsPath, { leads: [] });
  await safeWriteJson(assistantSessionsPath, { sessions: [] });
  await writeOperationsHubStorage({
    companies: [],
    contacts: [],
    opportunities: [],
    tasks: [],
    activities: [],
    roadmaps: [],
    assessments: [],
    consultantSessions: [],
  });
}

export async function seedDemoData() {
  await resetDemoData();

  const contactLead = createContactLead({
    contact: {
      name: "Olivia Grant",
      email: "olivia@harboradvisory.com",
      phone: "555-0101",
    },
    companyName: "Harbor Advisory Group",
    businessType: "Financial advisory firm",
    notes:
      "We want to automate first-response follow-up, client onboarding updates, and reporting visibility across the team.",
  });
  await leadRepository.saveLead(contactLead);
  const contactIngestion = await ingestLeadIntoOperationsHub(contactLead);

  const assessmentLead = createAssessmentLead({
    contact: {
      name: "Marcus Reed",
      email: "marcus@redwoodmortgage.com",
      phone: "555-0102",
    },
    businessType: "Mortgage broker",
    companyName: "Redwood Mortgage Partners",
    teamSize: "6-15",
    currentTools: ["HubSpot", "Google Workspace", "Calendly", "Zapier / Make / n8n"],
    biggestManualBottleneck: "slow lead follow-up",
    leadResponseSpeed: "More than 24 hours",
    schedulingProcess: "Mixed manual and calendar links",
    crmProcessMaturity: "Partially standardized",
    reportingVisibility: "Limited visibility",
    monthlyLeadVolume: "26-100",
  });
  await leadRepository.saveLead(assessmentLead);
  const assessmentIngestion = await ingestLeadIntoOperationsHub(assessmentLead);

  const consultantLead = createConsultantLead({
    contact: {
      name: "Avery Cole",
      email: "avery@northpeaklegal.com",
      phone: "555-0103",
    },
    businessType: "Law firm",
    companyName: "NorthPeak Legal",
    currentTools: ["Microsoft 365", "Airtable", "Calendly"],
    topOperationalProblem: "manual onboarding and paperwork",
    leadCustomerProcess:
      "New matters start through email and referrals, then staff manually moves intake details into a tracker, coordinates meetings, and updates clients separately.",
    desiredOutcome: "cleaner operations",
  });
  await leadRepository.saveLead(consultantLead);
  const consultantIngestion = await ingestLeadIntoOperationsHub(consultantLead);

  await appendNote({
    entityType: "company",
    entityId: consultantIngestion.company.id,
    companyId: consultantIngestion.company.id,
    contactId: consultantIngestion.contact.id,
    leadId: consultantLead.id,
    message:
      "Demo note: stakeholder review should focus on lead handoff, roadmap clarity, and booking readiness.",
  });

  await createTask({
    title: "Prepare demo walkthrough for RunOnAuto stakeholder review",
    type: "Internal",
    dueLabel: "Before demo",
    companyId: contactIngestion.company.id,
    contactId: contactIngestion.contact.id,
    leadId: contactLead.id,
  });

  const assistantSession: AssistantSession = {
    id: makeId("assistant_session"),
    stage: "handoff",
    status: "completed",
    companyId: consultantIngestion.company.id,
    leadId: consultantLead.id,
    sourcePage: "/contact/ai-consultant",
    tags: ["demo-seed", "ai-automation-consultant"],
    createdAt: now(),
    updatedAt: now(),
    collectedData: {
      businessType: consultantLead.businessProfile.businessType,
      companyName: consultantLead.businessProfile.companyName,
      teamSize: "6-15",
      contactName: consultantLead.contact.name,
      contactEmail: consultantLead.contact.email,
      currentTools: consultantLead.businessProfile.currentTools,
      leadCustomerProcess: consultantLead.businessProfile.leadCustomerProcess,
      crmProcessMaturity: "Partially standardized",
      biggestManualBottleneck: consultantLead.automationPainPoints.biggestManualBottleneck,
      leadResponseSpeed: "Same day",
      schedulingProcess: "Mixed manual and calendar links",
      reportingVisibility: "Some dashboards, low confidence",
      desiredOutcome: consultantLead.automationPainPoints.desiredOutcome,
    },
    suggestedReplies: ["Book My Free Automation Audit", "Review My Readiness Summary"],
    summary:
      "NorthPeak Legal assistant session. Readiness 67/100. Priority Moderate. Focus on onboarding automation, reporting visibility, and cleaner intake handoffs.",
    structuredOutput: {
      readinessScore: {
        score: 67,
        band: "Strong Readiness",
        implementationPriority: "Moderate",
        estimatedMonthlyHoursSavedRange: { low: 11, high: 23 },
        factors: {
          workflowRepetition: 15,
          leadResponseFriction: 12,
          toolFragmentation: 11,
          schedulingMaturityGap: 14,
          reportingVisibilityGap: 15,
        },
        rationale: [
          "The process is repeatable enough to automate cleanly.",
          "Scheduling and intake still rely on too many manual handoffs.",
          "Reporting confidence is not strong enough for consistent operational visibility.",
        ],
      },
      recommendedSolutionSlugs: consultantLead.recommendedSolutionSlugs,
      recommendations: consultantLead.recommendedSolutionSlugs.map((solutionSlug) => ({
        solutionSlug,
        reason: "Demo recommendation aligned to the current bottlenecks and desired outcomes.",
      })),
      roadmap: {
        immediateWins: consultantLead.consultantSummary.immediateWins,
        nextPhase: consultantLead.consultantSummary.nextPhase,
        growthPhase: consultantLead.consultantSummary.growthPhase,
        summary: consultantLead.consultantSummary.roadmapSummary,
      },
      bookingHandoff: {
        bookingContext: consultantLead.bookingContext,
        recap:
          "NorthPeak Legal has enough process repetition and operational friction to justify a phased automation engagement.",
        suggestedAuditAgenda: [
          "Review intake and onboarding handoffs.",
          "Confirm reporting requirements and status visibility gaps.",
          "Prioritize the first automation win and implementation phase.",
        ],
        assistantLeadId: consultantLead.id,
        companyId: consultantIngestion.company.id,
      },
    },
    messages: [
      {
        id: makeId("assistant"),
        role: "assistant",
        content:
          "I’m the RunOnAuto AI Automation Consultant. I’ll guide this review in stages so we can identify the clearest automation opportunities.",
        createdAt: now(),
      },
      {
        id: makeId("user"),
        role: "user",
        content: "We need cleaner onboarding and better reporting visibility.",
        createdAt: now(),
      },
      {
        id: makeId("assistant"),
        role: "assistant",
        content:
          "Based on what you shared, your automation readiness looks strong enough to justify a phased implementation plan.",
        createdAt: now(),
      },
    ],
  };
  await assistantSessionRepository.save(assistantSession);

  const operationsHub = await readOperationsHubStorage();
  return {
    environment: appEnv.adminDevMode ? "development" : "restricted",
    leads: 3,
    companies: operationsHub.companies.length,
    contacts: operationsHub.contacts.length,
    opportunities: operationsHub.opportunities.length,
    tasks: operationsHub.tasks.length,
    activities: operationsHub.activities.length,
    assistantSessions: 1,
  };
}
