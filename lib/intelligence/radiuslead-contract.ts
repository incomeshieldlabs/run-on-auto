import {
  AutomationReadinessPrediction,
  BusinessIntelligenceProfile,
  IntelligenceSignal,
  IntelligenceSourceAttribution,
  RegistryIdentifier,
  VerifiedIdentityRecord,
} from "@/lib/intelligence/types";
import { FollowUpPriority } from "@/lib/intake-types";

export type RadiusLeadContactHint = {
  name?: string;
  email?: string;
  phone?: string;
  roleHint?: string;
};

export type RadiusLeadCompanyCandidate = {
  externalEntityId: string;
  companyName: string;
  businessType: string;
  websiteUrl?: string;
  primaryDomain?: string;
  locationLabel?: string;
  contactHints: RadiusLeadContactHint[];
  attribution: IntelligenceSourceAttribution;
};

export type RadiusLeadEnrichmentPayload = {
  profile: Omit<BusinessIntelligenceProfile, "id" | "updatedAt">;
  verifiedIdentityRecords: Omit<VerifiedIdentityRecord, "id" | "verifiedAt">[];
  registryIdentifiers: RegistryIdentifier[];
  intelligenceSignals: Omit<IntelligenceSignal, "id" | "detectedAt">[];
};

export type RadiusLeadReadinessPayload = {
  prediction: Omit<AutomationReadinessPrediction, "id" | "createdAt">;
  recommendedOpportunity: {
    title: string;
    priority: FollowUpPriority;
    summary: string;
  };
};

export type RadiusLeadImportResult = {
  companyId: string;
  externalEntityId: string;
  createdCompany: boolean;
  attachedIdentityIds: string[];
  signalIds: string[];
  predictionId?: string;
  opportunityId?: string;
  events: string[];
};
