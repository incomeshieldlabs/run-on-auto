import {
  AutomationReadinessPrediction,
  BusinessIntelligenceProfile,
  OutcomeLearningRecord,
  OutcomeFeedback,
  VerifiedIdentityRecord,
  IntelligenceSignal,
} from "@/lib/intelligence/types";

export interface IntelligenceProfileRepository {
  save(profile: BusinessIntelligenceProfile): Promise<BusinessIntelligenceProfile>;
  getByCompanyId(companyId: string): Promise<BusinessIntelligenceProfile | null>;
}

export interface IntelligenceSignalRepository {
  save(signal: IntelligenceSignal): Promise<IntelligenceSignal>;
  listByCompanyId(companyId: string): Promise<IntelligenceSignal[]>;
  saveVerifiedIdentity(record: VerifiedIdentityRecord): Promise<VerifiedIdentityRecord>;
  listVerifiedIdentitiesByCompanyId(companyId: string): Promise<VerifiedIdentityRecord[]>;
}

export interface ReadinessPredictionRepository {
  save(prediction: AutomationReadinessPrediction): Promise<AutomationReadinessPrediction>;
  listByCompanyId(companyId: string): Promise<AutomationReadinessPrediction[]>;
}

export interface OutcomeLearningRepository {
  saveFeedback(feedback: OutcomeFeedback): Promise<OutcomeFeedback>;
  listFeedbackByCompanyId(companyId: string): Promise<OutcomeFeedback[]>;
  saveLearningRecord(record: OutcomeLearningRecord): Promise<OutcomeLearningRecord>;
  listLearningRecordsByCompanyId(companyId: string): Promise<OutcomeLearningRecord[]>;
}

type IntelligenceMemoryStore = {
  profiles: BusinessIntelligenceProfile[];
  signals: IntelligenceSignal[];
  verifiedIdentities: VerifiedIdentityRecord[];
  predictions: AutomationReadinessPrediction[];
  feedback: OutcomeFeedback[];
  learning: OutcomeLearningRecord[];
};

const memoryStore: IntelligenceMemoryStore = {
  profiles: [],
  signals: [],
  verifiedIdentities: [],
  predictions: [],
  feedback: [],
  learning: [],
};

class InMemoryIntelligenceProfileRepository implements IntelligenceProfileRepository {
  async save(profile: BusinessIntelligenceProfile) {
    memoryStore.profiles = [
      profile,
      ...memoryStore.profiles.filter((item) => item.id !== profile.id),
    ];
    return profile;
  }

  async getByCompanyId(companyId: string) {
    return memoryStore.profiles.find((item) => item.companyId === companyId) ?? null;
  }
}

class InMemoryIntelligenceSignalRepository implements IntelligenceSignalRepository {
  async save(signal: IntelligenceSignal) {
    memoryStore.signals = [
      signal,
      ...memoryStore.signals.filter((item) => item.id !== signal.id),
    ];
    return signal;
  }

  async listByCompanyId(companyId: string) {
    return memoryStore.signals.filter((item) => item.companyId === companyId);
  }

  async saveVerifiedIdentity(record: VerifiedIdentityRecord) {
    memoryStore.verifiedIdentities = [
      record,
      ...memoryStore.verifiedIdentities.filter((item) => item.id !== record.id),
    ];
    return record;
  }

  async listVerifiedIdentitiesByCompanyId(companyId: string) {
    return memoryStore.verifiedIdentities.filter((item) => item.companyId === companyId);
  }
}

class InMemoryReadinessPredictionRepository implements ReadinessPredictionRepository {
  async save(prediction: AutomationReadinessPrediction) {
    memoryStore.predictions = [
      prediction,
      ...memoryStore.predictions.filter((item) => item.id !== prediction.id),
    ];
    return prediction;
  }

  async listByCompanyId(companyId: string) {
    return memoryStore.predictions.filter((item) => item.companyId === companyId);
  }
}

class InMemoryOutcomeLearningRepository implements OutcomeLearningRepository {
  async saveFeedback(feedback: OutcomeFeedback) {
    memoryStore.feedback = [
      feedback,
      ...memoryStore.feedback.filter((item) => item.id !== feedback.id),
    ];
    return feedback;
  }

  async listFeedbackByCompanyId(companyId: string) {
    return memoryStore.feedback.filter((item) => item.companyId === companyId);
  }

  async saveLearningRecord(record: OutcomeLearningRecord) {
    memoryStore.learning = [
      record,
      ...memoryStore.learning.filter((item) => item.id !== record.id),
    ];
    return record;
  }

  async listLearningRecordsByCompanyId(companyId: string) {
    return memoryStore.learning.filter((item) => item.companyId === companyId);
  }
}

export const intelligenceProfileRepository: IntelligenceProfileRepository =
  new InMemoryIntelligenceProfileRepository();
export const intelligenceSignalRepository: IntelligenceSignalRepository =
  new InMemoryIntelligenceSignalRepository();
export const readinessPredictionRepository: ReadinessPredictionRepository =
  new InMemoryReadinessPredictionRepository();
export const outcomeLearningRepository: OutcomeLearningRepository =
  new InMemoryOutcomeLearningRepository();

export function resetIntelligenceRepositories() {
  memoryStore.profiles = [];
  memoryStore.signals = [];
  memoryStore.verifiedIdentities = [];
  memoryStore.predictions = [];
  memoryStore.feedback = [];
  memoryStore.learning = [];
}
