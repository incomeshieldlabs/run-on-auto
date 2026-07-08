export interface PeekopIntegrationHook {
  recordDocumentSigned(payload: {
    companyId: string;
    documentId: string;
    signerName: string;
    signedAt: string;
  }): Promise<void>;
}

export interface RadiusLeadIntegrationHook {
  importLeadBatch(payload: {
    source: string;
    companyCount: number;
    importedAt: string;
  }): Promise<void>;
}

export interface CareerIQIntegrationHook {
  syncCandidateActivity(payload: {
    companyId: string;
    candidateId: string;
    event: string;
    occurredAt: string;
  }): Promise<void>;
}
