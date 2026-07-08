import {
  AssessmentLeadInput,
  ConsultantLeadInput,
  ContactLeadInput,
  FollowUpPriority,
  LeadScore,
  RecommendedSolutionSlug,
} from "@/lib/intake-types";

const bottleneckRecommendations: Record<string, RecommendedSolutionSlug[]> = {
  "slow lead follow-up": ["ai-lead-capture", "ai-follow-up-automation", "crm-automation"],
  "manual onboarding and paperwork": ["document-automation", "workflow-automation", "business-process-automation"],
  "poor crm consistency": ["crm-automation", "workflow-automation"],
  "weak reporting visibility": ["business-reporting", "business-process-automation"],
  "too much scheduling and intake admin": ["ai-receptionist", "workflow-automation", "microsoft-365-automation"],
};

const outcomeRecommendations: Record<string, RecommendedSolutionSlug[]> = {
  "faster lead response": ["ai-lead-capture", "ai-follow-up-automation", "crm-automation"],
  "cleaner operations": ["workflow-automation", "business-process-automation", "microsoft-365-automation"],
  "better reporting": ["business-reporting", "crm-automation"],
  "less document work": ["document-automation", "workflow-automation"],
  "better client communication": ["ai-follow-up-automation", "ai-receptionist", "ai-chatbots"],
};

function uniqueSolutions(items: RecommendedSolutionSlug[]): RecommendedSolutionSlug[] {
  return [...new Set(items)].slice(0, 4);
}

export function inferRecommendedSolutions(input: {
  biggestManualBottleneck?: string;
  desiredOutcome?: string;
  currentTools?: string[];
  leadResponseSpeed?: string;
  reportingVisibility?: string;
}): RecommendedSolutionSlug[] {
  const recs: RecommendedSolutionSlug[] = [];

  if (input.biggestManualBottleneck) {
    recs.push(...(bottleneckRecommendations[input.biggestManualBottleneck] ?? ["workflow-automation"]));
  }

  if (input.desiredOutcome) {
    recs.push(...(outcomeRecommendations[input.desiredOutcome] ?? []));
  }

  if (input.currentTools?.includes("Microsoft 365")) {
    recs.push("microsoft-365-automation");
  }

  if (input.leadResponseSpeed === "More than 24 hours") {
    recs.push("ai-follow-up-automation", "ai-lead-capture");
  }

  if (input.reportingVisibility === "Mostly manual and delayed") {
    recs.push("business-reporting");
  }

  return uniqueSolutions(recs.length > 0 ? recs : ["workflow-automation", "business-process-automation"]);
}

export function scoreAssessmentLead(input: AssessmentLeadInput): LeadScore {
  let score = 42;

  const teamSizeWeights: Record<string, number> = {
    "1-5": 4,
    "6-15": 9,
    "16-50": 13,
    "51+": 16,
  };

  const leadVolumeWeights: Record<string, number> = {
    "0-25": 3,
    "26-100": 8,
    "101-300": 12,
    "301+": 15,
  };

  const maturityWeights: Record<string, number> = {
    "Mostly manual": 14,
    "Partially standardized": 9,
    "Documented but inconsistent": 7,
    "Well-defined and measured": 3,
  };

  const visibilityWeights: Record<string, number> = {
    "Mostly manual and delayed": 14,
    "Limited visibility": 10,
    "Some dashboards, low confidence": 7,
    "Strong visibility": 3,
  };

  const responseWeights: Record<string, number> = {
    "More than 24 hours": 13,
    "Same day": 8,
    "Within a few hours": 4,
    "Within 15 minutes": 1,
  };

  score += teamSizeWeights[input.teamSize] ?? 0;
  score += leadVolumeWeights[input.monthlyLeadVolume] ?? 0;
  score += maturityWeights[input.crmProcessMaturity] ?? 0;
  score += visibilityWeights[input.reportingVisibility] ?? 0;
  score += responseWeights[input.leadResponseSpeed] ?? 0;

  if (input.currentTools.length <= 2) {
    score += 6;
  }

  const normalized = Math.min(100, Math.max(28, score));
  const lowHours = Math.max(6, Math.round(normalized / 6));
  const highHours = Math.max(lowHours + 6, Math.round(normalized / 3.2));

  return {
    readinessScore: normalized,
    implementationPriority:
      normalized >= 78 ? "High" : normalized >= 58 ? "Moderate" : "Low",
    estimatedMonthlyHoursSavedRange: {
      low: lowHours,
      high: highHours,
    },
  };
}

export function scoreContactLead(input: ContactLeadInput): LeadScore {
  const notesLength = input.notes.trim().length;
  const readinessScore = Math.min(76, 44 + Math.round(notesLength / 18));

  return {
    readinessScore,
    implementationPriority: readinessScore >= 64 ? "Moderate" : "Low",
    estimatedMonthlyHoursSavedRange: {
      low: 4,
      high: readinessScore >= 64 ? 18 : 12,
    },
  };
}

export function scoreConsultantLead(input: ConsultantLeadInput): LeadScore {
  let score = 48;

  if (input.currentTools.length >= 4) {
    score += 10;
  }

  if (input.topOperationalProblem.includes("lead") || input.topOperationalProblem.includes("follow-up")) {
    score += 10;
  }

  if (input.leadCustomerProcess.length > 70) {
    score += 8;
  }

  if (input.desiredOutcome.length > 40) {
    score += 7;
  }

  const readinessScore = Math.min(88, score);

  return {
    readinessScore,
    implementationPriority: readinessScore >= 72 ? "High" : "Moderate",
    estimatedMonthlyHoursSavedRange: {
      low: 8,
      high: readinessScore >= 72 ? 28 : 20,
    },
  };
}

export function determineFollowUpPriority(leadScore: LeadScore): FollowUpPriority {
  if (leadScore.readinessScore >= 82) {
    return "urgent";
  }
  if (leadScore.readinessScore >= 68) {
    return "high";
  }
  if (leadScore.readinessScore >= 52) {
    return "normal";
  }
  return "low";
}

export function buildConsultantRoadmap(input: ConsultantLeadInput) {
  const recommendations = inferRecommendedSolutions({
    biggestManualBottleneck: input.topOperationalProblem,
    desiredOutcome: input.desiredOutcome,
    currentTools: input.currentTools,
  });

  return {
    recommendedSolutions: recommendations,
    immediateWins: [
      "Clarify the intake trigger and the first workflow handoff.",
      "Remove one repetitive communication or update step from the current process.",
      "Capture consistent data at the point where work first enters the business.",
    ],
    nextPhase: [
      "Connect the current tools so status and ownership stay visible.",
      "Automate follow-up, reminders, and internal routing around the core process.",
      "Standardize reporting inputs for leadership visibility.",
    ],
    growthPhase: [
      "Expand automation into client lifecycle and operational reporting.",
      "Add exception handling, dashboards, and more structured process governance.",
      "Prepare for CRM, email, and booking integration across the full intake flow.",
    ],
    roadmapSummary:
      "Start with the workflow that is creating the most avoidable friction, then connect the systems around it before expanding into broader operational automation.",
  };
}
