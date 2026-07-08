export type RecommendedSolutionSlug =
  | "ai-lead-capture"
  | "ai-follow-up-automation"
  | "ai-receptionist"
  | "crm-automation"
  | "microsoft-365-automation"
  | "workflow-automation"
  | "ai-chatbots"
  | "business-reporting"
  | "document-automation"
  | "business-process-automation";

export type FollowUpPriority = "low" | "normal" | "high" | "urgent";

export type CRMProvider = "mock" | "hubspot" | "gohighlevel" | "airtable";
export type BookingProvider = "custom" | "calendly" | "google" | "outlook" | "mock";
export type NotificationProvider = "mock" | "email" | "slack";

export type LeadScore = {
  readinessScore: number;
  implementationPriority: "Low" | "Moderate" | "High";
  estimatedMonthlyHoursSavedRange: {
    low: number;
    high: number;
  };
};

export type SourcePage =
  | "/contact"
  | "/contact/assessment"
  | "/contact/consultant-experience"
  | "/contact/ai-consultant";

export type IntegrationStatus = {
  provider: string;
  status: "mock" | "pending" | "not-configured";
  note: string;
  lastAttemptAt?: string;
};

export type BookingContextInput = {
  leadId: string;
  sessionId?: string;
  companyId?: string;
  contactName: string;
  contactEmail: string;
  companyName: string;
  source: SourcePage;
  readinessScore?: number;
  recommendedSolutions: RecommendedSolutionSlug[];
  auditAgenda: string[];
};

export type BookingContext = {
  provider: BookingProvider;
  providerName: string;
  bookingUrl: string;
  ctaLabel: string;
  source: SourcePage;
  leadId: string;
  sessionId?: string;
  companyId?: string;
  contactName: string;
  contactEmail: string;
  companyName: string;
  readinessScore?: number;
  recommendedSolutions: RecommendedSolutionSlug[];
  auditAgenda: string[];
  publicQuery: Record<string, string>;
  supportsPrefill: boolean;
  supportsAvailabilityLookup: boolean;
  supportsDirectScheduling: boolean;
  isConfigured: boolean;
  providerMessage: string;
};

export type BusinessProfile = {
  businessType: string;
  companyName: string;
  teamSize: string;
  monthlyLeadVolume?: string;
  currentTools: string[];
  leadCustomerProcess?: string;
  crmProcessMaturity?: string;
  reportingVisibility?: string;
};

export type AutomationPainPoints = {
  biggestManualBottleneck: string;
  leadResponseSpeed?: string;
  schedulingProcess?: string;
  topOperationalProblem?: string;
  desiredOutcome?: string;
  notes?: string;
};

export type LeadContact = {
  name: string;
  email: string;
  phone?: string;
};

export type BaseLead = {
  id: string;
  type: "contact" | "assessment" | "consultant";
  contact: LeadContact;
  businessProfile: BusinessProfile;
  automationPainPoints: AutomationPainPoints;
  recommendedSolutionSlugs: RecommendedSolutionSlug[];
  leadScore: LeadScore;
  followUpPriority: FollowUpPriority;
  sourcePage: SourcePage;
  submissionTimestamp: string;
  tags: string[];
  crmHandoffStatus: IntegrationStatus;
  notificationStatus: {
    ownerNotification: IntegrationStatus;
    leadConfirmation: IntegrationStatus;
  };
  bookingContext: BookingContext;
};

export type ContactLead = BaseLead & {
  type: "contact";
};

export type AssessmentLead = BaseLead & {
  type: "assessment";
  assessmentAnswers: {
    schedulingProcess: string;
    crmProcessMaturity: string;
    reportingVisibility: string;
    monthlyLeadVolume: string;
    leadResponseSpeed: string;
  };
};

export type ConsultantLead = BaseLead & {
  type: "consultant";
  consultantSummary: {
    immediateWins: string[];
    nextPhase: string[];
    growthPhase: string[];
    roadmapSummary: string;
  };
};

export type AnyLead = ContactLead | AssessmentLead | ConsultantLead;

export type ContactLeadInput = {
  contact: LeadContact;
  companyName: string;
  businessType: string;
  notes: string;
};

export type AssessmentLeadInput = {
  contact: LeadContact;
  businessType: string;
  companyName: string;
  teamSize: string;
  currentTools: string[];
  biggestManualBottleneck: string;
  leadResponseSpeed: string;
  schedulingProcess: string;
  crmProcessMaturity: string;
  reportingVisibility: string;
  monthlyLeadVolume: string;
};

export type ConsultantLeadInput = {
  contact: LeadContact;
  businessType: string;
  companyName: string;
  currentTools: string[];
  topOperationalProblem: string;
  leadCustomerProcess: string;
  desiredOutcome: string;
};

export type LeadStorage = {
  leads: AnyLead[];
};
