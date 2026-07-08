import {
  AnyLead,
  AssessmentLead,
  AssessmentLeadInput,
  ConsultantLead,
  ConsultantLeadInput,
  ContactLead,
  ContactLeadInput,
} from "@/lib/intake-types";
import { buildBookingContext } from "@/lib/booking";
import { appEnv } from "@/lib/env";
import {
  buildConsultantRoadmap,
  determineFollowUpPriority,
  inferRecommendedSolutions,
  scoreAssessmentLead,
  scoreConsultantLead,
  scoreContactLead,
} from "@/lib/intake-scoring";

function createLeadId(type: AnyLead["type"]) {
  return `${type}_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}

export function createContactLead(input: ContactLeadInput): ContactLead {
  const leadScore = scoreContactLead(input);
  const recommendedSolutionSlugs = inferRecommendedSolutions({
    biggestManualBottleneck: "manual onboarding and paperwork",
  });
  const id = createLeadId("contact");
  const bookingContext = buildBookingContext({
    leadId: id,
    contactName: input.contact.name,
    contactEmail: input.contact.email,
    companyName: input.companyName,
    source: "/contact",
    readinessScore: leadScore.readinessScore,
    recommendedSolutions: recommendedSolutionSlugs,
    auditAgenda: [
      "Review your current intake process and automation goals.",
      "Identify the highest-friction manual handoff or follow-up step.",
      "Outline the best first automation win for the free audit.",
    ],
  });

  return {
    id,
    type: "contact",
    contact: input.contact,
    businessProfile: {
      businessType: input.businessType,
      companyName: input.companyName,
      teamSize: "Unknown",
      currentTools: [],
    },
    automationPainPoints: {
      biggestManualBottleneck: "manual onboarding and paperwork",
      notes: input.notes,
    },
    recommendedSolutionSlugs,
    leadScore,
    followUpPriority: determineFollowUpPriority(leadScore),
    sourcePage: "/contact",
    submissionTimestamp: new Date().toISOString(),
    tags: ["free-automation-audit", "contact-intake"],
    crmHandoffStatus: {
      provider: appEnv.crmProvider,
      status: "pending",
      note: "Lead is ready for CRM handoff through the configured adapter.",
    },
    notificationStatus: {
      ownerNotification: {
        provider: appEnv.notificationProvider,
        status: "pending",
        note: "Owner notification will use the configured notification adapter.",
      },
      leadConfirmation: {
        provider: appEnv.notificationProvider,
        status: "pending",
        note: "Lead confirmation will use the configured notification adapter.",
      },
    },
    bookingContext,
  };
}

export function createAssessmentLead(input: AssessmentLeadInput): AssessmentLead {
  const leadScore = scoreAssessmentLead(input);
  const recommendedSolutionSlugs = inferRecommendedSolutions({
    biggestManualBottleneck: input.biggestManualBottleneck,
    currentTools: input.currentTools,
    leadResponseSpeed: input.leadResponseSpeed,
    reportingVisibility: input.reportingVisibility,
  });
  const id = createLeadId("assessment");
  const bookingContext = buildBookingContext({
    leadId: id,
    contactName: input.contact.name,
    contactEmail: input.contact.email,
    companyName: input.companyName,
    source: "/contact/assessment",
    readinessScore: leadScore.readinessScore,
    recommendedSolutions: recommendedSolutionSlugs,
    auditAgenda: [
      "Review the readiness assessment score and biggest operational gap.",
      "Prioritize the first automation opportunity based on team workflow and tools.",
      "Confirm the recommended implementation sequence for the audit.",
    ],
  });

  return {
    id,
    type: "assessment",
    contact: input.contact,
    businessProfile: {
      businessType: input.businessType,
      companyName: input.companyName,
      teamSize: input.teamSize,
      monthlyLeadVolume: input.monthlyLeadVolume,
      currentTools: input.currentTools,
      crmProcessMaturity: input.crmProcessMaturity,
      reportingVisibility: input.reportingVisibility,
    },
    automationPainPoints: {
      biggestManualBottleneck: input.biggestManualBottleneck,
      leadResponseSpeed: input.leadResponseSpeed,
      schedulingProcess: input.schedulingProcess,
    },
    recommendedSolutionSlugs,
    leadScore,
    followUpPriority: determineFollowUpPriority(leadScore),
    sourcePage: "/contact/assessment",
    submissionTimestamp: new Date().toISOString(),
    tags: ["assessment", "free-automation-audit"],
    crmHandoffStatus: {
      provider: appEnv.crmProvider,
      status: "pending",
      note: "Assessment lead is ready for CRM handoff through the configured adapter.",
    },
    notificationStatus: {
      ownerNotification: {
        provider: appEnv.notificationProvider,
        status: "pending",
        note: "Owner notification will use the configured notification adapter.",
      },
      leadConfirmation: {
        provider: appEnv.notificationProvider,
        status: "pending",
        note: "Lead confirmation will use the configured notification adapter.",
      },
    },
    bookingContext,
    assessmentAnswers: {
      schedulingProcess: input.schedulingProcess,
      crmProcessMaturity: input.crmProcessMaturity,
      reportingVisibility: input.reportingVisibility,
      monthlyLeadVolume: input.monthlyLeadVolume,
      leadResponseSpeed: input.leadResponseSpeed,
    },
  };
}

export function createConsultantLead(input: ConsultantLeadInput): ConsultantLead {
  const leadScore = scoreConsultantLead(input);
  const roadmap = buildConsultantRoadmap(input);
  const id = createLeadId("consultant");
  const bookingContext = buildBookingContext({
    leadId: id,
    contactName: input.contact.name,
    contactEmail: input.contact.email,
    companyName: input.companyName,
    source: "/contact/consultant-experience",
    readinessScore: leadScore.readinessScore,
    recommendedSolutions: roadmap.recommendedSolutions,
    auditAgenda: [
      "Review the consultant roadmap and immediate automation wins.",
      "Validate the next-phase systems plan and reporting priorities.",
      "Define the scope for the free automation audit and implementation path.",
    ],
  });

  return {
    id,
    type: "consultant",
    contact: input.contact,
    businessProfile: {
      businessType: input.businessType,
      companyName: input.companyName,
      teamSize: "Unknown",
      currentTools: input.currentTools,
      leadCustomerProcess: input.leadCustomerProcess,
    },
    automationPainPoints: {
      biggestManualBottleneck: input.topOperationalProblem,
      topOperationalProblem: input.topOperationalProblem,
      desiredOutcome: input.desiredOutcome,
    },
    recommendedSolutionSlugs: roadmap.recommendedSolutions,
    leadScore,
    followUpPriority: determineFollowUpPriority(leadScore),
    sourcePage: "/contact/consultant-experience",
    submissionTimestamp: new Date().toISOString(),
    tags: ["consultant-intake", "free-automation-audit"],
    crmHandoffStatus: {
      provider: appEnv.crmProvider,
      status: "pending",
      note: "Consultant lead is ready for CRM handoff through the configured adapter.",
    },
    notificationStatus: {
      ownerNotification: {
        provider: appEnv.notificationProvider,
        status: "pending",
        note: "Owner notification will use the configured notification adapter.",
      },
      leadConfirmation: {
        provider: appEnv.notificationProvider,
        status: "pending",
        note: "Lead confirmation will use the configured notification adapter.",
      },
    },
    bookingContext,
    consultantSummary: {
      immediateWins: roadmap.immediateWins,
      nextPhase: roadmap.nextPhase,
      growthPhase: roadmap.growthPhase,
      roadmapSummary: roadmap.roadmapSummary,
    },
  };
}
