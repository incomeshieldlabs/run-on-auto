import { AnyLead, FollowUpPriority, RecommendedSolutionSlug } from "@/lib/intake-types";

export type OpportunityStage =
  | "New"
  | "Qualified"
  | "Discovery"
  | "Proposal"
  | "Implementation"
  | "Active Client"
  | "Expansion"
  | "Closed";

export type TaskType =
  | "Follow-up"
  | "Call"
  | "Meeting"
  | "Proposal"
  | "Implementation"
  | "Internal";

export type ActivityType =
  | "Lead created"
  | "Assessment completed"
  | "Consultant session finished"
  | "Task created"
  | "Task completed"
  | "Opportunity created"
  | "Opportunity moved"
  | "Booking completed"
  | "Company created"
  | "Contact created"
  | "Record reused"
  | "Note appended"
  | "Booking context generated"
  | "Intelligence event recorded";

export type Company = {
  id: string;
  name: string;
  profile: {
    businessType: string;
    teamSize?: string;
    monthlyLeadVolume?: string;
    currentTools: string[];
    sourceLeadId?: string;
    primaryDomain?: string;
  };
  contactIds: string[];
  opportunityIds: string[];
  assessmentIds: string[];
  consultantSessionIds: string[];
  roadmapIds: string[];
  activityIds: string[];
  createdAt: string;
  updatedAt: string;
};

export type ContactRecord = {
  id: string;
  companyId: string;
  name: string;
  email: string;
  phone?: string;
  role: "Primary Contact" | "Prospect" | "Client Contact";
  createdAt: string;
  updatedAt: string;
};

export type OpportunityRecord = {
  id: string;
  companyId: string;
  contactId?: string;
  leadId?: string;
  title: string;
  stage: OpportunityStage;
  priority: FollowUpPriority;
  recommendedSolutions: RecommendedSolutionSlug[];
  sourcePage: AnyLead["sourcePage"];
  createdAt: string;
  updatedAt: string;
};

export type TaskRecord = {
  id: string;
  companyId?: string;
  contactId?: string;
  opportunityId?: string;
  leadId?: string;
  title: string;
  type: TaskType;
  status: "Open" | "Completed";
  dueLabel: string;
  createdAt: string;
  completedAt?: string;
};

export type ActivityRecord = {
  id: string;
  type: ActivityType;
  entityType:
    | "lead"
    | "company"
    | "contact"
    | "opportunity"
    | "task"
    | "assessment"
    | "consultant-session";
  entityId: string;
  companyId?: string;
  contactId?: string;
  leadId?: string;
  message: string;
  metadata?: Record<string, string>;
  timestamp: string;
};

export type RoadmapRecord = {
  id: string;
  companyId: string;
  leadId?: string;
  immediateWins: string[];
  nextPhase: string[];
  growthPhase: string[];
  recommendedSolutions: RecommendedSolutionSlug[];
  summary: string;
  createdAt: string;
};

export type AssessmentRecord = {
  id: string;
  companyId: string;
  contactId?: string;
  leadId: string;
  readinessScore: number;
  implementationPriority: "Low" | "Moderate" | "High";
  estimatedMonthlyHoursSavedRange: {
    low: number;
    high: number;
  };
  recommendedSolutions: RecommendedSolutionSlug[];
  createdAt: string;
};

export type ConsultantSessionRecord = {
  id: string;
  companyId: string;
  contactId?: string;
  leadId: string;
  desiredOutcome?: string;
  roadmapId?: string;
  createdAt: string;
};

export type PipelineOverview = {
  stage: OpportunityStage;
  count: number;
};

export type OperationsHubStorage = {
  companies: Company[];
  contacts: ContactRecord[];
  opportunities: OpportunityRecord[];
  tasks: TaskRecord[];
  activities: ActivityRecord[];
  roadmaps: RoadmapRecord[];
  assessments: AssessmentRecord[];
  consultantSessions: ConsultantSessionRecord[];
};
