import { BookingContext, FollowUpPriority, RecommendedSolutionSlug } from "@/lib/intake-types";

export type AssistantStage =
  | "introduction"
  | "business_profile"
  | "current_systems"
  | "operational_friction"
  | "readiness_qualification"
  | "recommendation"
  | "handoff";

export type AssistantMessageRole = "assistant" | "user" | "system";

export type AssistantMessage = {
  id: string;
  role: AssistantMessageRole;
  content: string;
  createdAt: string;
};

export type AssistantReadinessScore = {
  score: number;
  band: "Early Opportunity" | "Moderate Readiness" | "Strong Readiness" | "High Readiness";
  implementationPriority: "Low" | "Moderate" | "High";
  estimatedMonthlyHoursSavedRange: {
    low: number;
    high: number;
  };
  factors: {
    workflowRepetition: number;
    leadResponseFriction: number;
    toolFragmentation: number;
    schedulingMaturityGap: number;
    reportingVisibilityGap: number;
  };
  rationale: string[];
};

export type AssistantRecommendation = {
  solutionSlug: RecommendedSolutionSlug;
  reason: string;
};

export type AssistantRoadmap = {
  immediateWins: string[];
  nextPhase: string[];
  growthPhase: string[];
  summary: string;
};

export type AssistantBookingHandoff = {
  bookingContext: BookingContext;
  recap: string;
  suggestedAuditAgenda: string[];
  assistantLeadId?: string;
  companyId?: string;
};

export type AssistantStructuredOutput = {
  readinessScore?: AssistantReadinessScore;
  recommendations?: AssistantRecommendation[];
  recommendedSolutionSlugs?: RecommendedSolutionSlug[];
  roadmap?: AssistantRoadmap;
  bookingHandoff?: AssistantBookingHandoff;
};

export type AssistantCollectedData = {
  businessType?: string;
  companyName?: string;
  teamSize?: string;
  contactName?: string;
  contactEmail?: string;
  currentTools: string[];
  leadCustomerProcess?: string;
  crmProcessMaturity?: string;
  biggestManualBottleneck?: string;
  leadResponseSpeed?: string;
  schedulingProcess?: string;
  reportingVisibility?: string;
  desiredOutcome?: string;
};

export type AssistantSession = {
  id: string;
  stage: AssistantStage;
  status: "active" | "completed";
  companyId?: string;
  leadId?: string;
  messages: AssistantMessage[];
  collectedData: AssistantCollectedData;
  suggestedReplies: string[];
  summary?: string;
  structuredOutput?: AssistantStructuredOutput;
  tags: string[];
  sourcePage: "/contact/ai-consultant";
  createdAt: string;
  updatedAt: string;
};

export type AssistantTurnRequest = {
  sessionId?: string;
  message?: string;
  stage?: AssistantStage;
  companyId?: string;
};

export type AssistantTurnResponse = {
  sessionId: string;
  stage: AssistantStage;
  assistantMessage: AssistantMessage;
  suggestedReplies: string[];
  structuredOutput?: AssistantStructuredOutput;
  session: AssistantSession;
  error?: string;
};

export const assistantStageOrder: AssistantStage[] = [
  "introduction",
  "business_profile",
  "current_systems",
  "operational_friction",
  "readiness_qualification",
  "recommendation",
  "handoff",
];

export const assistantTeamSizes = ["1-5", "6-15", "16-50", "51+"] as const;
export const assistantCrmProcessMaturity = [
  "Mostly manual",
  "Partially standardized",
  "Documented but inconsistent",
  "Well-defined and measured",
] as const;
export const assistantLeadResponseSpeeds = [
  "Within 15 minutes",
  "Within a few hours",
  "Same day",
  "More than 24 hours",
] as const;
export const assistantSchedulingProcesses = [
  "Manual back-and-forth",
  "A booking tool with manual follow-up",
  "Standard scheduling with some automation",
  "Mostly automated and consistent",
] as const;
export const assistantReportingVisibilityLevels = [
  "Mostly manual and delayed",
  "Limited visibility",
  "Some dashboards, low confidence",
  "Strong visibility",
] as const;
export const assistantBottlenecks = [
  "slow lead follow-up",
  "manual onboarding and paperwork",
  "poor crm consistency",
  "weak reporting visibility",
  "too much scheduling and intake admin",
] as const;
export const assistantDesiredOutcomes = [
  "faster lead response",
  "cleaner operations",
  "better reporting",
  "less document work",
  "better client communication",
] as const;
