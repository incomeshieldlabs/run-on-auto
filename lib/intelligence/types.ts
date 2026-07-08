export type RegistrySource =
  | "npi"
  | "nipr"
  | "dot"
  | "finra"
  | "manual"
  | "other_public_record";

export type SignalConfidence = "low" | "medium" | "high" | "verified";

export type IntelligenceSignalCategory =
  | "verified_identity"
  | "booking_gap"
  | "chatbot_gap"
  | "crm_gap"
  | "follow_up_gap"
  | "reporting_gap"
  | "growth_signal"
  | "location_change"
  | "hiring_signal"
  | "review_activity"
  | "website_change"
  | "technology_stack"
  | "compliance_registry"
  | "expansion_opportunity";

export type IntelligenceSourceAttribution = {
  sourceType: "registry" | "website" | "manual" | "platform" | "other_public_record";
  sourceName: string;
  sourceUrl?: string;
  capturedAt: string;
  note?: string;
};

export type RegistryIdentifier = {
  source: RegistrySource;
  value: string;
  label?: string;
  issuedJurisdiction?: string;
  attribution: IntelligenceSourceAttribution;
};

export type VerifiedIdentityRecord = {
  id: string;
  companyId?: string;
  externalEntityId?: string;
  legalName: string;
  confidence: SignalConfidence;
  source: RegistrySource;
  identifiers: RegistryIdentifier[];
  verifiedAt: string;
  attribution: IntelligenceSourceAttribution;
};

export type SignalEvidence = {
  id: string;
  evidenceType:
    | "registry_record"
    | "website_observation"
    | "technology_detection"
    | "review_pattern"
    | "location_change"
    | "manual_note"
    | "other_public_record";
  summary: string;
  observedValue?: string;
  observedAt: string;
  sourceUrl?: string;
  attribution: IntelligenceSourceAttribution;
};

export type AutomationGapHypothesis = {
  id: string;
  category: IntelligenceSignalCategory;
  title: string;
  summary: string;
  confidence: SignalConfidence;
  recommendation: string;
  validationStatus: "pending" | "validated" | "rejected";
  evidenceIds: string[];
};

export type IntelligenceSignal = {
  id: string;
  companyId?: string;
  externalEntityId?: string;
  category: IntelligenceSignalCategory;
  label: string;
  evidence: SignalEvidence[];
  confidence: SignalConfidence;
  recommendation: string;
  detectedAt: string;
  attribution: IntelligenceSourceAttribution;
};

export type AutomationReadinessPrediction = {
  id: string;
  companyId?: string;
  externalEntityId?: string;
  summary: string;
  confidence: SignalConfidence;
  predictedReadinessBand:
    | "early_opportunity"
    | "moderate_readiness"
    | "strong_readiness"
    | "high_readiness";
  recommendedActions: string[];
  hypotheses: AutomationGapHypothesis[];
  signalIds: string[];
  createdAt: string;
  attribution: IntelligenceSourceAttribution;
};

export type MonitoringSignal = {
  id: string;
  companyId?: string;
  category:
    | "booking_path_change"
    | "website_change"
    | "review_change"
    | "location_change"
    | "service_change"
    | "hiring_change"
    | "contact_flow_change";
  summary: string;
  confidence: SignalConfidence;
  detectedAt: string;
  attribution: IntelligenceSourceAttribution;
};

export type BusinessIntelligenceProfile = {
  id: string;
  companyId?: string;
  externalEntityId?: string;
  displayName: string;
  websiteUrl?: string;
  bookingUrl?: string;
  contactFlowSummary?: string;
  visibleTechnologyStack: string[];
  reviewActivitySummary?: string;
  growthIndicators: string[];
  serviceCategoryChanges: string[];
  onlineEngagementSignals: string[];
  automationGapIndicators: string[];
  sourceAttributions: IntelligenceSourceAttribution[];
  updatedAt: string;
};

export type OutcomeFeedback = {
  id: string;
  companyId: string;
  opportunityId?: string;
  predictionId?: string;
  signalIds: string[];
  outcomeType:
    | "prediction_validated"
    | "prediction_rejected"
    | "proposal_sent"
    | "proposal_signed"
    | "implementation_started"
    | "implementation_success"
    | "expansion_detected"
    | "opportunity_lost";
  summary: string;
  recordedAt: string;
  attribution: IntelligenceSourceAttribution;
};

export type OutcomeLearningRecord = {
  id: string;
  companyId: string;
  predictionId?: string;
  signalIds: string[];
  feedbackIds: string[];
  learningSummary: string;
  createdAt: string;
  updatedAt: string;
};

export type IntelligenceSnapshot = {
  profile?: BusinessIntelligenceProfile;
  verifiedIdentities: VerifiedIdentityRecord[];
  signals: IntelligenceSignal[];
  readinessPredictions: AutomationReadinessPrediction[];
  monitoringSignals: MonitoringSignal[];
  outcomeFeedback: OutcomeFeedback[];
  learningRecords: OutcomeLearningRecord[];
  generatedAt: string;
};
