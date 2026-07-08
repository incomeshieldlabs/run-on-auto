import { companyRepository } from "@/lib/operations-hub/repositories";
import {
  createCompany,
  createOpportunity,
  getCompanySummary,
  recordActivity,
} from "@/lib/operations-hub/services";
import { normalizeWhitespace } from "@/lib/validation";
import {
  createIntelligenceEvent,
  IntelligenceEvent,
} from "@/lib/intelligence/events";
import {
  intelligenceProfileRepository,
  intelligenceSignalRepository,
  outcomeLearningRepository,
  readinessPredictionRepository,
} from "@/lib/intelligence/repositories";
import {
  AutomationReadinessPrediction,
  BusinessIntelligenceProfile,
  IntelligenceSignal,
  IntelligenceSnapshot,
  IntelligenceSourceAttribution,
  OutcomeFeedback,
  OutcomeLearningRecord,
  VerifiedIdentityRecord,
} from "@/lib/intelligence/types";
import {
  RadiusLeadCompanyCandidate,
  RadiusLeadEnrichmentPayload,
  RadiusLeadImportResult,
  RadiusLeadReadinessPayload,
} from "@/lib/intelligence/radiuslead-contract";

function makeId(prefix: string) {
  return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}

function now() {
  return new Date().toISOString();
}

async function resolveCompany(candidate: RadiusLeadCompanyCandidate) {
  const byDomain =
    candidate.primaryDomain
      ? await companyRepository.findByDomain(candidate.primaryDomain)
      : null;
  if (byDomain) {
    return { company: byDomain, createdCompany: false };
  }

  const byName = await companyRepository.findByName(candidate.companyName);
  if (byName) {
    return { company: byName, createdCompany: false };
  }

  const company = await createCompany({
    name: candidate.companyName,
    profile: {
      businessType: candidate.businessType,
      currentTools: [],
      primaryDomain: candidate.primaryDomain,
    },
  });
  return { company, createdCompany: true };
}

async function recordIntelligenceActivity(input: {
  companyId: string;
  entityId: string;
  message: string;
  metadata?: Record<string, string>;
}) {
  return recordActivity({
    type: "Intelligence event recorded",
    entityType: "company",
    entityId: input.entityId,
    companyId: input.companyId,
    message: input.message,
    metadata: input.metadata,
  });
}

function buildProfileFromEnrichment(
  companyId: string,
  externalEntityId: string,
  payload: RadiusLeadEnrichmentPayload,
): BusinessIntelligenceProfile {
  return {
    ...payload.profile,
    id: makeId("intel_profile"),
    companyId,
    externalEntityId,
    displayName: payload.profile.displayName,
    visibleTechnologyStack: payload.profile.visibleTechnologyStack,
    growthIndicators: payload.profile.growthIndicators,
    serviceCategoryChanges: payload.profile.serviceCategoryChanges,
    onlineEngagementSignals: payload.profile.onlineEngagementSignals,
    automationGapIndicators: payload.profile.automationGapIndicators,
    sourceAttributions: payload.profile.sourceAttributions,
    updatedAt: now(),
  };
}

export async function ingestRadiusLeadCandidate(input: {
  candidate: RadiusLeadCompanyCandidate;
  enrichment?: RadiusLeadEnrichmentPayload;
  readiness?: RadiusLeadReadinessPayload;
}): Promise<RadiusLeadImportResult> {
  const { company, createdCompany } = await resolveCompany(input.candidate);
  const events: IntelligenceEvent[] = [];
  const attachedIdentityIds: string[] = [];
  const signalIds: string[] = [];

  events.push(
    createIntelligenceEvent({
      type: "radiuslead.company.discovered",
      sourceProduct: "radiuslead",
      companyId: company.id,
      externalEntityId: input.candidate.externalEntityId,
      confidence: "medium",
      payload: {
        companyName: input.candidate.companyName,
        businessType: input.candidate.businessType,
      },
      attribution: input.candidate.attribution,
    }),
  );

  await recordIntelligenceActivity({
    companyId: company.id,
    entityId: company.id,
    message: `RadiusLead candidate ingested for ${company.name}.`,
    metadata: {
      sourceProduct: "radiuslead",
      externalEntityId: input.candidate.externalEntityId,
    },
  });

  if (input.enrichment) {
    const profile = buildProfileFromEnrichment(
      company.id,
      input.candidate.externalEntityId,
      input.enrichment,
    );
    await intelligenceProfileRepository.save(profile);

    events.push(
      createIntelligenceEvent({
        type: "radiuslead.company.enriched",
        sourceProduct: "radiuslead",
        companyId: company.id,
        externalEntityId: input.candidate.externalEntityId,
        confidence: "medium",
        payload: {
          profileId: profile.id,
          technologyStackCount: profile.visibleTechnologyStack.length,
        },
        attribution: input.candidate.attribution,
      }),
    );

    for (const record of input.enrichment.verifiedIdentityRecords) {
      const attached = await attachVerifiedIdentity({
        companyId: company.id,
        record: {
          ...record,
          id: makeId("verified_identity"),
          companyId: company.id,
          externalEntityId: input.candidate.externalEntityId,
          verifiedAt: now(),
        },
      });
      attachedIdentityIds.push(attached.id);
    }

    for (const signal of input.enrichment.intelligenceSignals) {
      const createdSignal = await addIntelligenceSignal({
        companyId: company.id,
        signal: {
          ...signal,
          id: makeId("intel_signal"),
          companyId: company.id,
          externalEntityId: input.candidate.externalEntityId,
          detectedAt: now(),
        },
      });
      signalIds.push(createdSignal.id);
    }
  }

  let predictionId: string | undefined;
  let opportunityId: string | undefined;

  if (input.readiness) {
    const prediction = await createReadinessPrediction({
      companyId: company.id,
      prediction: {
        ...input.readiness.prediction,
        id: makeId("prediction"),
        companyId: company.id,
        externalEntityId: input.candidate.externalEntityId,
        createdAt: now(),
      },
    });
    predictionId = prediction.id;
    opportunityId = (
      await createOpportunityFromPrediction({
        companyId: company.id,
        prediction,
        recommendation: input.readiness.recommendedOpportunity,
      })
    )?.id;
    events.push(
      createIntelligenceEvent({
        type: "radiuslead.opportunity.recommended",
        sourceProduct: "radiuslead",
        companyId: company.id,
        externalEntityId: input.candidate.externalEntityId,
        confidence: prediction.confidence,
        payload: {
          predictionId: prediction.id,
          opportunityId,
          recommendation: input.readiness.recommendedOpportunity.summary,
        },
        attribution: input.readiness.prediction.attribution,
      }),
    );
  }

  return {
    companyId: company.id,
    externalEntityId: input.candidate.externalEntityId,
    createdCompany,
    attachedIdentityIds,
    signalIds,
    predictionId,
    opportunityId,
    events: events.map((event) => event.id),
  };
}

export async function attachVerifiedIdentity(input: {
  companyId: string;
  record: VerifiedIdentityRecord;
}) {
  const saved = await intelligenceSignalRepository.saveVerifiedIdentity(input.record);
  await recordIntelligenceActivity({
    companyId: input.companyId,
    entityId: saved.id,
    message: `Verified identity attached from ${saved.source} for ${saved.legalName}.`,
    metadata: {
      source: saved.source,
      confidence: saved.confidence,
    },
  });
  return saved;
}

export async function addIntelligenceSignal(input: {
  companyId: string;
  signal: IntelligenceSignal;
}) {
  const saved = await intelligenceSignalRepository.save(input.signal);
  await recordIntelligenceActivity({
    companyId: input.companyId,
    entityId: saved.id,
    message: `Intelligence signal recorded: ${saved.label}. Recommendation: ${saved.recommendation}.`,
    metadata: {
      category: saved.category,
      confidence: saved.confidence,
    },
  });
  return saved;
}

export async function createReadinessPrediction(input: {
  companyId: string;
  prediction: AutomationReadinessPrediction;
}) {
  const saved = await readinessPredictionRepository.save(input.prediction);
  await recordIntelligenceActivity({
    companyId: input.companyId,
    entityId: saved.id,
    message: `Automation readiness prediction recorded with ${saved.confidence} confidence.`,
    metadata: {
      confidence: saved.confidence,
      predictedBand: saved.predictedReadinessBand,
    },
  });
  return saved;
}

export async function recordOutcomeFeedback(input: {
  feedback: OutcomeFeedback;
  learningSummary?: string;
}) {
  const savedFeedback = await outcomeLearningRepository.saveFeedback(input.feedback);
  const learningRecord: OutcomeLearningRecord = {
    id: makeId("learning"),
    companyId: input.feedback.companyId,
    predictionId: input.feedback.predictionId,
    signalIds: input.feedback.signalIds,
    feedbackIds: [savedFeedback.id],
    learningSummary:
      normalizeWhitespace(
        input.learningSummary ??
          `Outcome feedback recorded: ${input.feedback.outcomeType}. ${input.feedback.summary}`,
      ),
    createdAt: now(),
    updatedAt: now(),
  };
  await outcomeLearningRepository.saveLearningRecord(learningRecord);
  await recordIntelligenceActivity({
    companyId: input.feedback.companyId,
    entityId: savedFeedback.id,
    message: `Outcome feedback recorded: ${input.feedback.outcomeType}.`,
    metadata: {
      outcomeType: input.feedback.outcomeType,
      predictionId: input.feedback.predictionId ?? "",
    },
  });
  return { feedback: savedFeedback, learningRecord };
}

export async function getCompanyIntelligenceSummary(companyId: string): Promise<{
  companySummary: Awaited<ReturnType<typeof getCompanySummary>>;
  snapshot: IntelligenceSnapshot;
} | null> {
  const companySummary = await getCompanySummary(companyId);
  if (!companySummary) return null;

  const [profile, verifiedIdentities, signals, readinessPredictions, outcomeFeedback, learningRecords] =
    await Promise.all([
      intelligenceProfileRepository.getByCompanyId(companyId),
      intelligenceSignalRepository.listVerifiedIdentitiesByCompanyId(companyId),
      intelligenceSignalRepository.listByCompanyId(companyId),
      readinessPredictionRepository.listByCompanyId(companyId),
      outcomeLearningRepository.listFeedbackByCompanyId(companyId),
      outcomeLearningRepository.listLearningRecordsByCompanyId(companyId),
    ]);

  return {
    companySummary,
    snapshot: {
      profile: profile ?? undefined,
      verifiedIdentities,
      signals,
      readinessPredictions,
      monitoringSignals: [],
      outcomeFeedback,
      learningRecords,
      generatedAt: now(),
    },
  };
}

export async function createOpportunityFromPrediction(input: {
  companyId: string;
  prediction: AutomationReadinessPrediction;
  recommendation: {
    title: string;
    priority: "low" | "normal" | "high" | "urgent";
    summary: string;
  };
}) {
  const opportunity = await createOpportunity({
    companyId: input.companyId,
    title: input.recommendation.title,
    stage:
      input.prediction.predictedReadinessBand === "high_readiness" ||
      input.prediction.predictedReadinessBand === "strong_readiness"
        ? "Qualified"
        : "New",
    priority: input.recommendation.priority,
    recommendedSolutions: [],
    sourcePage: "/contact/ai-consultant",
  });
  await recordIntelligenceActivity({
    companyId: input.companyId,
    entityId: opportunity.id,
    message: `Opportunity created from intelligence prediction. ${input.recommendation.summary}`,
    metadata: {
      predictionId: input.prediction.id,
      confidence: input.prediction.confidence,
    },
  });
  return opportunity;
}

export function buildManualAttribution(
  sourceName: string,
  note?: string,
): IntelligenceSourceAttribution {
  return {
    sourceType: "manual",
    sourceName,
    note,
    capturedAt: now(),
  };
}
